export const truncateHeadline = (text = '', max = 50) => {
  const trimmed = text.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1).trim()}…`;
};

export const conversationalHeadline = (text = '') => {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return 'Here is something worth knowing today.';
  if (/[.!?]$/.test(normalized)) return normalized;
  return `${normalized}.`;
};

export const cleanArticleText = (article = {}) => {
  const parts = [article.description, article.content, article.full_description]
    .filter(Boolean)
    .map((v) => String(v).replace(/\[\+\d+ chars\]/g, '').trim());
  return parts.join(' ');
};
