const axios = require('axios');
const config = require('../config');

// Konversi format OpenAI messages ke format Gemini contents
const toGeminiContents = (messages) => {
  return messages
    .filter((m) => m.role !== 'system') // Gemini tidak support role 'system' secara langsung
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));
};

// Ambil system prompt dari messages jika ada
const getSystemInstruction = (messages) => {
  const sys = messages.find((m) => m.role === 'system');
  return sys ? { parts: [{ text: sys.content }] } : null;
};

exports.sendMessage = async ({ messages, user }) => {
  const model = config.GEMINI_MODEL || 'gemini-1.5-flash';
  const apiKey = config.GEMINI_API_KEY;

  if (!apiKey) throw new Error('GEMINI_API_KEY belum diisi di .env');

  const apiUrl =
    config.GEMINI_API_URL ||
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const payload = {
    contents: toGeminiContents(messages)
  };

  const systemInstruction = getSystemInstruction(messages);
  if (systemInstruction) {
    payload.systemInstruction = systemInstruction;
  }

  try {
    const response = await axios.post(apiUrl, payload, {
      headers: { 'Content-Type': 'application/json' }
    });

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || 'Maaf, tidak ada jawaban dari Gemini.';
  } catch (err) {
    const errMsg = err.response?.data?.error?.message || err.message;
    throw new Error(`[Gemini Error] ${errMsg}`);
  }
};
