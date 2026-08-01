module.exports = {
  name: 'ping',
  description: 'Cek apakah bot hidup',
  async execute(sock, msg, args, context) {
    await sock.sendMessage(context.chatId, { text: 'PONG! ✅' });
  }
};
