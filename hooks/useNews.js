import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchNews } from '../services/newsService';

export const useNews = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const loadNews = useCallback(async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchNews(query);
      setArticles(data);
    } catch (err) {
      setError(err.message || 'Unable to load news right now.');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews('startup OR business OR technology');
  }, [loadNews]);

  const filtered = useMemo(() => {
    if (!search.trim()) return articles;
    const q = search.toLowerCase();
    return articles.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
    );
  }, [articles, search]);

  return {
    articles: filtered,
    featured: filtered.slice(0, 5),
    picks: filtered.slice(0, 12),
    loading,
    error,
    search,
    setSearch,
    refresh: loadNews,
  };
};
