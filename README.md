# WhatsApp Bot Catat Keuangan

Bot WhatsApp sederhana untuk mencatat pemasukan dan pengeluaran langsung dari chat WhatsApp.

Project ini dibuat menggunakan Node.js dan library whatsapp-web.js.

## Fitur

- Mencatat pemasukan
- Mencatat pengeluaran
- Menyimpan data keuangan
- Mengecek saldo
- Menggunakan WhatsApp sebagai interface

## Teknologi yang digunakan

- Node.js
- whatsapp-web.js
- JavaScript
- JSON database

## Cara Install

1. Clone repository

git clone https://github.com/BimaNakMeletup/bot-catat-keuangan-di-wa-.git

2. Masuk ke folder project

cd bot-catat-keuangan-di-wa-

3. Install dependencies

npm install

4. Jalankan bot

node bot.js

5. Scan QR Code dengan WhatsApp

## Contoh Command Bot

pemasukan 50000
pengeluaran 20000
saldo

Contoh:

pemasukan 100000 gaji
pengeluaran 15000 makan

## Struktur Project

bot-catat-keuangan-di-wa
│
├ bot.js
├ package.json
├ package-lock.json
├ data.json
└ README.md

## Cara Kerja Bot

1. User mengirim pesan ke WhatsApp bot
2. Bot membaca pesan menggunakan whatsapp-web.js
3. Bot memproses command
4. Data disimpan ke file JSON
5. Bot mengirim respon kembali ke user

## Catatan

Folder berikut tidak diupload ke GitHub:

node_modules  
.wwebjs_cache  

## Author

Bima Nak Meletup