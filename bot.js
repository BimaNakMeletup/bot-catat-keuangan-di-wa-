const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot siap!');
});

client.on('message_create', msg => {

    const text = msg.body.toLowerCase();

    if(text.includes(",")){

        const parts = text.split(",");

        const keterangan = parts[0].trim();
        const jumlah = parseInt(parts[1]);

        let data = [];

        if(fs.existsSync("data.json")){
            data = JSON.parse(fs.readFileSync("data.json"));
        }

        data.push({
            tanggal: new Date(),
            keterangan,
            jumlah
        });

        fs.writeFileSync("data.json", JSON.stringify(data,null,2));

        msg.reply("Catatan disimpan ✅");

    }

});

client.initialize();