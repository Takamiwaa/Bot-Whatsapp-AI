const fs = require('fs');
const config = require('../config');

const loadMemory = () => {
  try {
    if (!fs.existsSync(config.MEMORY_FILE)) {
      fs.mkdirSync(require('path').dirname(config.MEMORY_FILE), { recursive: true });
      fs.writeFileSync(config.MEMORY_FILE, JSON.stringify({}), 'utf8');
    }

    const raw = fs.readFileSync(config.MEMORY_FILE, 'utf8');
    return JSON.parse(raw || '{}');
  } catch (error) {
    console.error('Failed to load memory:', error);
    return {};
  }
};

const saveMemory = (data) => {
  try {
    fs.writeFileSync(config.MEMORY_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Failed to save memory:', error);
  }
};

const memory = {
  data: loadMemory(),

  getConversation: (chatId) => {
    return memory.data[chatId] || [];
  },

  addMessage: (chatId, message) => {
    const conversation = memory.getConversation(chatId);
    conversation.push(message);
    memory.data[chatId] = conversation.slice(-20);
    saveMemory(memory.data);
  },

  clearConversation: (chatId) => {
    delete memory.data[chatId];
    saveMemory(memory.data);
  }
};

module.exports = { memory };
