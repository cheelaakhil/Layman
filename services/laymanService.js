const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.1-8b-instant';
const SYSTEM_PROMPT =
  'You are Layman AI. Explain things in very simple, everyday language. Keep answers under 2 sentences. Avoid jargon.';
const REQUEST_TIMEOUT_MS = 15000;
let hasLoggedGroqEnv = false;
const debugLog = (...args) => {
  if (__DEV__) console.log(...args);
};

const toText = (value) => (value ? String(value).trim() : '');
const articleTitle = (article = {}) => toText(article.fullTitle || article.title) || 'this story';
const articleContext = (article = {}) =>
  toText(article.content || article.description) ||
  'The article talks about a recent business or tech update and why it could matter to people.';

const parseSuggestions = (text) =>
  text
    .split('\n')
    .map((line) => line.replace(/^[-\d.)\s]+/, '').trim())
    .filter(Boolean)
    .slice(0, 3)
    .map((line) => line.replace(/^['"`]|['"`]$/g, '').split(' ').slice(0, 8).join(' '));

const callGroq = async (messages) => {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY?.trim();
  if (!hasLoggedGroqEnv) {
    debugLog('[Layman AI] Env check:', { hasGroqKey: Boolean(apiKey) });
    hasLoggedGroqEnv = true;
  }

  if (!apiKey) {
    throw new Error('Missing EXPO_PUBLIC_GROQ_API_KEY.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.4,
        max_tokens: 180,
        messages,
      }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const details = await response.text().catch(() => 'no-body');
    debugLog('[Layman AI] Groq request failed:', {
      status: response.status,
      bodyPreview: details.slice(0, 180),
    });
    throw new Error(`Groq API error (${response.status}): ${details.slice(0, 160)}`);
  }

  const data = await response.json();
  debugLog('[Layman AI] Live response received:', {
    id: data?.id,
    model: data?.model,
  });
  if (!data?.choices?.length) {
    debugLog('[Layman AI] Unexpected Groq response shape', data);
  }
  return data?.choices?.[0]?.message?.content?.trim() || '';
};

export const getLaymanResponse = async (article, question) => {
  try {
    const content = await callGroq([
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: `Article title: ${articleTitle(article)}\nArticle context: ${articleContext(article)}\nQuestion: ${question}\nReply in at most 2 short sentences.`,
      },
    ]);

    const twoSentences = content.split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
    if (!twoSentences) {
      return 'Groq returned an empty response. Please ask again.';
    }
    return twoSentences;
  } catch (error) {
    debugLog('[Layman AI] getLaymanResponse fallback:', error?.message || error);
    return `I could not get a live AI response right now. ${error?.message || 'Please verify your Groq API key and network.'}`;
  }
};

export const generateSuggestions = async (article) => {
  try {
    const content = await callGroq([
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: `Article title: ${articleTitle(article)}\nArticle context: ${articleContext(article)}\nGenerate exactly 3 short follow-up questions, each max 8 words.`,
      },
    ]);

    const suggestions = parseSuggestions(content);
    if (suggestions.length === 3) return suggestions;
  } catch (error) {
    debugLog('[Layman AI] generateSuggestions fallback:', error?.message || error);
  }

  return [];
};
