# bot whatsapp by Takamiwaa

bot whatsapp ai berbasis node.js + baileys dengan dukungan gemini, openai, openrouter, dan ollama.

dokumen ini menjelaskan fitur, cara pasang, dan cara menjalankan bot 24 jam atau tidak.

---

# bot whatsapp by Takamiwaa

whatsapp ai bot built with node.js + baileys supporting gemini, openai, openrouter, and ollama.

this document explains the features, installation, and how to run the bot 24/7 or not.

## fitur utama / main features

- login whatsapp dengan qr code / qr code login
- reconnect otomatis saat koneksi terputus / automatic reconnect when disconnected
- command prefix `.`
- ai reply langsung dari chat / ai replies directly in chat
- memory percakapan per chat / per-chat conversation memory
- private chat support
- owner-only command support
- modular command dan handler / modular command and handler structure
- fallback ai otomatis untuk pesan biasa / automatic ai fallback for normal messages

## command bawaan / built-in commands

- `.menu` - tampilkan daftar command yang tersedia / show available commands
- `.ping` - cek apakah bot hidup / check if the bot is alive
- `.ai <pertanyaan>` - tanya ai langsung / ask ai directly
- `.clear` - hapus memory percakapan chat ini (owner only) / clear this chat memory (owner only)

## persyaratan / requirements

- node.js 18+ atau versi terbaru yang kompatibel / node.js 18+ or compatible latest version
- npm
- koneksi internet untuk provider ai selain ollama lokal / internet connection for ai providers except local ollama
- whatsapp aktif di ponsel untuk scan qr / active whatsapp on phone to scan qr

## konfigurasi / configuration

1. buat file `.env` di root repo / create `.env` file in the repo root.
2. isi provider yang ingin digunakan / set the provider you want to use:
   - `AI_PROVIDER=openrouter` atau `gemini`, `openai`, `ollama`
3. isi api key provider yang dipakai / fill in the provider api key you use:
   - `GEMINI_API_KEY`
   - `OPENAI_API_KEY`
   - `OPENROUTER_API_KEY`
4. ubah pengaturan bot / edit bot settings:
   - `OWNER_NUMBER` = nomor owner +62xxx@s.whatsapp.net / owner number example +628999998790@s.whatsapp.net
   - `PREFIX` = prefix command, default `.`
   - `BOT_NAME` = nama bot / bot name

## instalasi windows / windows installation

1. buka terminal powershell atau cmd / open powershell or cmd.
2. masuk ke folder project / go to the project folder:
   ```powershell
   cd "path\ke\Bot Whatsapp By Takamiwaa"
   ```
3. install dependencies / install dependencies:
   ```powershell
   npm install
   ```
4. buat salinan `.env` atau edit file `.env` langsung / create or edit `.env`.
5. jalankan bot / run the bot:
   ```powershell
   npm start
   ```
6. scan qr code di terminal menggunakan aplikasi whatsapp / scan the qr code in terminal with whatsapp app.

## instalasi linux / linux installation

1. buka terminal / open terminal.
2. masuk ke folder project / go to the project folder:
   ```bash
   cd "/home/username/Dokumen/Bot Whatsapp By Takamiwaa"
   ```
3. install dependencies / install dependencies:
   ```bash
   npm install
   ```
4. buat atau edit file `.env` / create or edit `.env`.
5. jalankan bot / run the bot:
   ```bash
   npm start
   ```
6. scan qr code di terminal / scan the qr code in terminal.

## jalankan 24 jam / run 24/7

opsi 1: gunakan pm2 (direkomendasikan) / option 1: use pm2 (recommended)

```bash
npm install -g pm2
pm2 start index.js --name bot-whatsapp-Takamiwaa
pm2 save
pm2 startup
```

opsi 2: gunakan systemd (linux) / option 2: use systemd (linux)

buat file service `/etc/systemd/system/bot-whatsapp.service` dengan isi / create service file `/etc/systemd/system/bot-whatsapp.service` with content:

```ini
[Unit]
Description=bot whatsapp by Takamiwaa
After=network.target

[Service]
Type=simple
WorkingDirectory=/home/username/Dokumen/Bot Whatsapp By Takamiwaa
ExecStart=/usr/bin/node /home/username/Dokumen/Bot Whatsapp By Takamiwaa/index.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

lalu aktifkan / then activate:

```bash
sudo systemctl daemon-reload
sudo systemctl enable bot-whatsapp.service
sudo systemctl start bot-whatsapp.service
sudo systemctl status bot-whatsapp.service
```

opsi 3: jalankan di server / vps dengan `screen`, `tmux`, atau docker / option 3: run on a server / vps with `screen`, `tmux`, or docker.

## jalankan non-24 jam / run non-24/7

cukup jalankan / just run:

```bash
npm start
```

jika terminal ditutup, bot akan berhenti / if the terminal closes, the bot will stop.

## catatan penting / important notes

- session whatsapp tersimpan di folder `session/`.
  / whatsapp session is stored in the `session/` folder.
- jika logout permanen, hapus folder `session/` dan scan ulang qr.
  / if permanent logout occurs, delete the `session/` folder and rescan qr.
- memory percakapan tersimpan di `database/chat.json`.
  / conversation memory is stored in `database/chat.json`.
- ollama lokal bekerja tanpa internet jika server ollama berjalan di `OLLAMA_API_URL`.
  / local ollama works without internet if ollama server runs at `OLLAMA_API_URL`.
- untuk provider online, pastikan api key valid.
  / for online providers, make sure api key is valid.

## struktur project / project structure

- `index.js` - entry point bot
- `config.js` - konfigurasi utama / main configuration
- `commands/` - file command bot / bot command files
- `handler/` - logic pesan, command, ai / message, command, ai logic
- `lib/` - helper dan wrapper ai / helper and ai wrapper
- `database/chat.json` - memory percakapan / conversation memory
- `session/` - file auth whatsapp / whatsapp auth files
