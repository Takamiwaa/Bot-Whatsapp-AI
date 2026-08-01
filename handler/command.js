const fs = require('fs');
const path = require('path');
const config = require('../config');
const aiHandler = require('./ai');

const commandsPath = path.join(__dirname, '..', 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
const commands = {};

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if (command && command.name) {
    commands[command.name] = command;
  }
}

exports.handle = async (sock, msg, fullText, context) => {
  const args = fullText.slice(context.PREFIX.length).trim().split(/\s+/);
  const commandName = args.shift().toLowerCase();
  const command = commands[commandName];

  if (!command) {
    await sock.sendMessage(context.chatId, {
      text: 'command tidak ditemukan. ketik `.menu` untuk melihat daftar command.'
    });
    return;
  }

  if (command.ownerOnly && context.sender !== config.OWNER_NUMBER) {
    await sock.sendMessage(context.chatId, {
      text: 'command ini hanya dapat digunakan oleh owner.'
    });
    return;
  }

  try {
    await command.execute(sock, msg, args, context);
  } catch (error) {
    console.error('command error:', error);
    await sock.sendMessage(context.chatId, {
      text: 'terjadi kesalahan saat menjalankan command.'
    });
  }
};

exports.handleAiFallback = async (sock, msg, text, context) => {
  if (!text) return;

  // reaction saat ai sedang memproses
  await sock.sendMessage(context.chatId, {
    react: {
      text: '⏳',
      key: msg.key
    }
  });
 // pesan ini custom untuk dikirm ke user, bisa diubah sesuai kebutuhan
 // this message is customized for sending to users and can be modified as needed.
 await sock.sendMessage(context.chatId, { 
  text:
`pesan ini dijawab oleh bot otomatis.

tunggu sebentar, pesanmu sedang diproses dan akan segera disampaikan ke owin.

informasi:
- bot aktif otomatis setiap hari pukul 08.00–22.00 WIB dan mati otomatis.
- di luar jam tersebut bot tidak membalas pesan.
- untuk respons lebih cepat, hubungi: padangalba@gmail.com.
- ketik .menu untuk melihat daftar fitur (kalau gabut).`
});

  try {
    const response = await aiHandler.ask(text, context);

    // ubah reaction menjadi selesai
    await sock.sendMessage(context.chatId, {
      react: {
        text: '✅',
        key: msg.key
      }
    });

    await sock.sendMessage(context.chatId, {
      text: `pesan ini dijawab oleh bot berbasis AI.\n\n${response}`
    });
  } catch (error) {
    console.error('ai fallback error:', error);

    // ubah reaction menjadi gagal
    await sock.sendMessage(context.chatId, {
      react: {
        text: '❌',
        key: msg.key
      }
    });

    const errMsg = error?.message || 'tidak diketahui';

    await sock.sendMessage(context.chatId, {
      text: `maaf, ai sedang tidak dapat memproses permintaan.\n\n${errMsg}`
    });
  }
};