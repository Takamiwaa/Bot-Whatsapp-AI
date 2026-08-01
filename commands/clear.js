const { memory } = require('../lib/helper');

module.exports = {
  name: 'clear',
  description: 'Hapus memory percakapan untuk chat ini (owner only)',
  ownerOnly: true,
  async execute(sock, msg, args, context) {
    memory.clearConversation(context.chatId);
    await sock.sendMessage(context.chatId, { text: 'Memory percakapan berhasil dibersihkan.' });
  }
};
