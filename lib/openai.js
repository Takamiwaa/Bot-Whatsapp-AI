const axios = require('axios');
const config = require('../config');

exports.sendMessage = async ({ messages, user }) => {
  const apiUrl = config.OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions';
  const apiKey = config.OPENAI_API_KEY;

  if (!apiKey) throw new Error('OPENAI_API_KEY belum diisi di .env');

  const payload = {
    model: config.OPENAI_MODEL || 'gpt-4o-mini',
    messages,
    max_tokens: 1024
  };

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json'
  };

  try {
    const response = await axios.post(apiUrl, payload, { headers });
    return response.data.choices?.[0]?.message?.content?.trim() || 'Maaf, tidak ada jawaban dari OpenAI.';
  } catch (err) {
    const errMsg = err.response?.data?.error?.message || err.message;
    throw new Error(`[OpenAI Error] ${errMsg}`);
  }
};
