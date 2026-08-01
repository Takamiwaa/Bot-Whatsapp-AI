const commandHandler = require('./command');

const extractText = (message) => {
  if (!message) return '';
  return message.conversation || message.extendedTextMessage?.text || '';
};

const isGroupChat = (chatId) => chatId.endsWith('@g.us');

exports.handle = async (sock, msg, context) => {
  const message = msg.message;
  if (!message) return;

  const text = extractText(message).trim();
  if (!text) return;

  const groupChat = isGroupChat(context.chatId);
  if (groupChat) {
    // Abaikan semua pesan grup, termasuk command dan AI
    // Ignore all group messages, including commands and AI
    return;
  }

  const prefix = context.PREFIX || '.';

  if (text.startsWith(prefix)) {
    await commandHandler.handle(sock, msg, text, context);
    return;
  }

  await commandHandler.handleAiFallback(sock, msg, text, context);
};
