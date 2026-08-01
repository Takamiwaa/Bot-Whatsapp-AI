const config = require('../config');
const fs = require('fs');
const path = require('path');

module.exports = {
  name: 'menu',
  description: 'Tampilkan daftar command',
  async execute(sock, msg, args, context) {
    const commandFiles = fs.readdirSync(path.join(__dirname)).filter((file) => file.endsWith('.js'));
    const commandList = commandFiles.map((file) => {
      const cmd = require(path.join(__dirname, file));
      return `*${config.PREFIX}${cmd.name}* - ${cmd.description || '-'} `;
    }).join('\n');

    const reply = `Hai ${context.pushName}!\nBerikut menu command:\n\n${commandList}`;
    await sock.sendMessage(context.chatId, { text: reply });
  }
};
