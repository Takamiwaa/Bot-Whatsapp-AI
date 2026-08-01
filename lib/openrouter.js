const axios = require('axios');
const config = require('../config');

exports.sendMessage = async ({ messages, user }) => {
  const apiUrl = config.OPENROUTER_API_URL || 'https://openrouter.ai/api/v1/chat/completions';
  const apiKey = config.OPENROUTER_API_KEY;

  if (!apiKey) throw new Error('OPENROUTER_API_KEY belum diisi di .env');

  // OpenRouter menggunakan model yang bisa diset tersendiri, default ke model gratis
  const model = config.OPENROUTER_MODEL || 'openai/gpt-3.5-turbo';

  const payload = {
    model,
    messages,
    max_tokens: 1024
  };

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': 'https://github.com/galangbot', // optional, untuk identifikasi di OpenRouter
    'X-Title': config.BOT_NAME || 'GalangBot'
  };

  try {
    const response = await axios.post(apiUrl, payload, { headers });
    return response.data.choices?.[0]?.message?.content?.trim() || 'Maaf, tidak ada jawaban dari OpenRouter.';
  } catch (err) {
    const errMsg = err.response?.data?.error?.message || err.message;
    throw new Error(`[OpenRouter Error] ${errMsg}`);
  }
};
