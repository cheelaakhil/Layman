const sentenceSplit = (text = '') =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

const wordCount = (text = '') => text.split(/\s+/).filter(Boolean).length;

const clampWords = (text, min = 28, max = 35) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > max) {
    return `${words.slice(0, max).join(' ')}.`;
  }
  if (words.length < min) {
    const pad = ' This means changes could affect daily users and teams.';
    return clampWords(`${text}${pad}`, min, max);
  }
  return text;
};

export const buildSwipeCards = (article = {}) => {
  const baseText = `${article.description || ''} ${article.content || ''}`.trim();
  const sentences = sentenceSplit(baseText);
  const fallback = [
    'This story matters because it can change how people build, buy, or use products every day. It is useful to watch what happens next and why companies are reacting now.',
    'The key update is simple: a decision was made and teams are adjusting plans quickly. If this trend continues, users may notice easier tools, better services, or different prices soon.',
    'In plain words, this is about people trying to solve a problem faster than before. The result could shape future products and the way businesses compete over the next few months.',
  ];

  if (sentences.length < 4) {
    return fallback.map((text, index) => ({ id: String(index + 1), text }));
  }

  const grouped = [];
  for (let i = 0; i < 3; i += 1) {
    const a = sentences[i * 2] || sentences[0] || '';
    const b = sentences[i * 2 + 1] || sentences[1] || '';
    let pair = `${a} ${b}`.replace(/\s+/g, ' ').trim();
    pair = clampWords(pair);

    if (wordCount(pair) < 28 || wordCount(pair) > 35) {
      pair = fallback[i];
    }

    grouped.push({ id: String(i + 1), text: pair });
  }

  return grouped;
};
