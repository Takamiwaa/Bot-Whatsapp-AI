const axios = require('axios');
const config = require('../config');

exports.sendMessage = async ({ messages, user }) => {
  // Ollama pakai endpoint /api/chat (bukan /chat)
  const baseUrl = config.OLLAMA_API_URL || 'http://127.0.0.1:11434';
  const apiUrl = `${baseUrl}/api/chat`;
  const model = config.OLLAMA_MODEL || 'llama3';

  const payload = {
    model,
    messages,
    stream: false // Penting: matikan streaming agar dapat respon langsung
  };

  try {
    const response = await axios.post(apiUrl, payload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 60000 // Ollama lokal bisa lambat
    });

    // Ollama /api/chat mengembalikan: message.content
    const text = response.data?.message?.content?.trim();
    return text || 'Maaf, tidak ada jawaban dari Ollama.';
  } catch (err) {
    if (err.code === 'ECONNREFUSED') {
      throw new Error('[Ollama Error] Server Ollama tidak berjalan. Jalankan dulu: ollama serve');
    }
    const errMsg = err.response?.data?.error || err.message;
    throw new Error(`[Ollama Error] ${errMsg}`);
  }
};
