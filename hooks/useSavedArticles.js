import { useCallback, useEffect, useMemo, useState } from 'react';
import { getSavedArticles, saveArticle, unsaveArticle } from '../services/savedService';

export const useSavedArticles = (userId) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const loadSaved = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError('');
    try {
      const rows = await getSavedArticles(userId);
      setItems(rows.map((r) => ({ ...r, id: String(r.id), fullTitle: r.title, title: r.title, image: r.image })));
    } catch (err) {
      setError(err.message || 'Could not load saved articles.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadSaved();
  }, [loadSaved]);

  const toggleSave = async (article) => {
    if (!userId) return;
    const exists = items.some((item) => item.url === article.url);
    if (exists) {
      await unsaveArticle(userId, article.url);
    } else {
      await saveArticle(userId, article);
    }
    await loadSaved();
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter((it) => (it.title || '').toLowerCase().includes(q));
  }, [items, search]);

  return {
    items: filtered,
    loading,
    error,
    search,
    setSearch,
    toggleSave,
    reload: loadSaved,
    isSaved: (url) => items.some((it) => it.url === url),
  };
};
