require('dotenv').config();
const path = require('path');

module.exports = {
  // ai provider
  // isi salah satu: 'gemini', 'openai', 'openrouter', 'ollama'
  // if empty, it will be automatically detected from the available api key
  AI_PROVIDER: process.env.AI_PROVIDER || '',

  // gemini (google ai studio)
  // ubah jika menggunakan gemini api key
  // changeable if using gemini api key
  GEMINI_API_KEY:  process.env.GEMINI_API_KEY  || '',
  GEMINI_MODEL:    process.env.GEMINI_MODEL    || 'gemini-1.5-flash',
  GEMINI_API_URL:  process.env.GEMINI_API_URL  || '', // kosongkan untuk pakai url default / leave empty to use default url

  // openai
  // ubah jika menggunakan openai api key
  // changeable if using openai api key
  OPENAI_API_KEY:  process.env.OPENAI_API_KEY  || '',
  OPENAI_MODEL:    process.env.OPENAI_MODEL    || 'gpt-5.5',
  OPENAI_API_URL:  process.env.OPENAI_API_URL  || '', // kosongkan untuk pakai url default / leave empty to use default url

  // openrouter
  // ubah jika menggunakan openrouter api key
  // changeable if using openrouter api key
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY || '',
  OPENROUTER_MODEL:   process.env.OPENROUTER_MODEL   || 'openai/gpt-3.5-turbo',
  OPENROUTER_API_URL: process.env.OPENROUTER_API_URL || '', // kosongkan untuk pakai url default / leave empty to use default url

  // ollama (local)
  // ubah alamat jika ollama berjalan di host atau port berbeda
  // changeable if ollama runs on a different host or port
  OLLAMA_API_URL: process.env.OLLAMA_API_URL || 'http://127.0.0.1:11434',
  OLLAMA_MODEL:   process.env.OLLAMA_MODEL   || 'llama3',

  // bot settings
  // bagian ini bisa diubah: owner number, prefix, bot name
  // this section is changeable: owner number, prefix, bot name
  OWNER_NUMBER: process.env.OWNER_NUMBER || '',
  PREFIX:       process.env.PREFIX       || '.',
  BOT_NAME:     process.env.BOT_NAME     || 'owinBot',

  // paths
  SESSION_DIR:  path.join(__dirname, 'session'),
  MEMORY_FILE:  path.join(__dirname, 'database', 'chat.json')
};
