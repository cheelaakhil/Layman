import { supabase } from './supabase';

export const getSavedArticles = async (userId) => {
  const { data, error } = await supabase
    .from('saved_articles')
    .select('*')
    .eq('user_id', userId)
    .order('id', { ascending: false });

  if (error) throw error;
  return data || [];
};

export const isSaved = async (userId, url) => {
  const { data, error } = await supabase
    .from('saved_articles')
    .select('id')
    .eq('user_id', userId)
    .eq('url', url)
    .maybeSingle();

  if (error && error.code !== 'PGRST116') throw error;
  return Boolean(data?.id);
};

export const saveArticle = async (userId, article) => {
  const payload = {
    user_id: userId,
    title: article.fullTitle || article.title,
    image: article.image,
    url: article.url,
  };

  const { error } = await supabase.from('saved_articles').insert(payload);
  if (error) throw error;
};

export const unsaveArticle = async (userId, url) => {
  const { error } = await supabase
    .from('saved_articles')
    .delete()
    .eq('user_id', userId)
    .eq('url', url);

  if (error) throw error;
};
