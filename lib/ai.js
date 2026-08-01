const config = require('../config');

// Lazy-load provider agar tidak crash jika belum terinstall
const getProvider = (name) => require(`./${name}`);

// Deteksi otomatis provider berdasarkan API key yang terisi
const detectProvider = () => {
  const set = config.AI_PROVIDER?.toLowerCase();
  const validProviders = ['gemini', 'openai', 'openrouter', 'ollama'];

  if (set && validProviders.includes(set)) {
    if (set === 'gemini') {
      if (config.GEMINI_API_KEY) return 'gemini';
      console.warn('[AI] AI_PROVIDER=gemini ditetapkan tetapi GEMINI_API_KEY kosong. Menggunakan fallback.');
    }
    if (set === 'openai') {
      if (config.OPENAI_API_KEY) return 'openai';
      console.warn('[AI] AI_PROVIDER=openai ditetapkan tetapi OPENAI_API_KEY kosong. Menggunakan fallback.');
    }
    if (set === 'openrouter') {
      if (config.OPENROUTER_API_KEY) return 'openrouter';
      console.warn('[AI] AI_PROVIDER=openrouter ditetapkan tetapi OPENROUTER_API_KEY kosong. Menggunakan fallback.');
    }
    if (set === 'ollama') {
      return 'ollama'; // Ollama lokal, tidak butuh key
    }
  }

  if (config.GEMINI_API_KEY) return 'gemini';
  if (config.OPENAI_API_KEY) return 'openai';
  if (config.OPENROUTER_API_KEY) return 'openrouter';
  return 'ollama';
};

exports.sendMessage = async ({ messages, user }) => {
  const providerName = detectProvider();
  console.log(`[AI] Menggunakan provider: ${providerName}`);

  const client = getProvider(providerName);
  return client.sendMessage({ messages, user });
};

exports.getActiveProvider = detectProvider;
