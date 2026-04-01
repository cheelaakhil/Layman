import { conversationalHeadline, truncateHeadline } from '../utils/format';

const NEWS_ENDPOINT = 'https://newsdata.io/api/1/news';

const normalizeArticle = (item) => ({
  id: item.article_id || item.link || `${item.title}-${Date.now()}`,
  title: truncateHeadline(conversationalHeadline(item.title || 'Untitled story')),
  fullTitle: conversationalHeadline(item.title || 'Untitled story'),
  image:
    item.image_url ||
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
  source: item.source_id || 'news',
  description: item.description || '',
  content: item.content || item.description || '',
  url: item.link || '',
  publishedAt: item.pubDate || '',
});

export const fetchNews = async (query = '') => {
  const apiKey = process.env.EXPO_PUBLIC_NEWSDATA_API_KEY;
  if (!apiKey) {
    throw new Error('Missing EXPO_PUBLIC_NEWSDATA_API_KEY.');
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    language: 'en',
    category: 'business,technology',
  });

  if (query) params.append('q', query);

  const response = await fetch(`${NEWS_ENDPOINT}?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Could not fetch latest news.');
  }

  const data = await response.json();
  const results = Array.isArray(data.results) ? data.results : [];
  return results.map(normalizeArticle);
};
