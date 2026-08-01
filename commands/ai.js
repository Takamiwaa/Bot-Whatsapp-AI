module.exports = {
  name: 'ai',
  description: 'Tanya AI langsung dari WhatsApp',
  async execute(sock, msg, args, context) {
    const question = args.join(' ').trim();
    if (!question) {
      await sock.sendMessage(context.chatId, { text: 'Gunakan `.ai <pertanyaan>` untuk bertanya ke AI.' });
      return;
    }

    await sock.sendMessage(context.chatId, { text: 'Memproses AI... ⏳' });
    try {
      const response = await context.aiHandler.ask(question, context);
      await sock.sendMessage(context.chatId, { text: response });
    } catch (error) {
      console.error('AI command error:', error);
      await sock.sendMessage(context.chatId, { text: 'Maaf, AI tidak tersedia saat ini.' });
    }
  }
};
