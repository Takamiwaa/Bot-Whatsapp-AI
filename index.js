const fs = require('fs');
const path = require('path');
const qrcode = require('qrcode-terminal');
const pino = require('pino');
const config = require('./config');
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const messageHandler = require('./handler/message');
const aiHandler = require('./handler/ai');

const startBot = async () => {
  if (!fs.existsSync(config.SESSION_DIR)) {
    fs.mkdirSync(config.SESSION_DIR, { recursive: true });
  }

  const { state, saveCreds } = await useMultiFileAuthState(config.SESSION_DIR);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    auth: state,
    version,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    connectTimeoutMs: 60000
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('Scan QR code to login:');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'open') {
      console.log('✅ WhatsApp connected successfully.');
    }

    if (connection === 'close') {
      const reason = lastDisconnect?.error?.output?.payload?.statusCode;
      console.log('⚠️ Connection closed:', reason || lastDisconnect?.error?.message || 'unknown reason');

      if (lastDisconnect?.error?.output?.payload?.statusCode === DisconnectReason.loggedOut) {
        console.log('⚠️ Session logged out. Hapus folder session dan jalankan lagi.');
        fs.rmSync(config.SESSION_DIR, { recursive: true, force: true });
      } else {
        console.log('🔁 Mencoba reconnect...');
        startBot();
      }
    }
  });

  sock.ev.on('messages.upsert', async (m) => {
    try {
      const messages = m.messages;
      if (!messages || !messages.length) return;

      const msg = messages[0];
      if (!msg.message || msg.key.remoteJid === 'status@broadcast') return;
      if (msg.key.fromMe) return;

      const chatId = msg.key.remoteJid;
      const sender = msg.key.participant || msg.key.remoteJid;
      const pushName = msg.pushName || 'Pengguna';

      await messageHandler.handle(sock, msg, {
        chatId,
        sender,
        pushName,
        aiHandler,
        botId: sock.user.id,
        PREFIX: config.PREFIX,
        OWNER_NUMBER: config.OWNER_NUMBER
      });
    } catch (error) {
      console.error('Message handler error:', error);
    }
  });
};

startBot();
