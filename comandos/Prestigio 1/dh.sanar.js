const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.sanar",
    alias: ["dh.sanar"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 sanando en DH`)
            if(!filas) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)] })
            var limite;
            if(filas.prestigio === 1) limite = 500;
            else if(filas.prestigio === 2) limite = 3000;
            else if(filas.prestigio === 3) limite = 10000;
            if(filas.coins<limite) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)] })
            let maximo_vida = 100+(((filas.nivel)-1)*2)
            if(filas.vida>=maximo_vida) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:confused: **No necesitas curarte**`).setColor(0x9262FF)] })
            db_discordhunter.run(`UPDATE usuarios SET coins = ${filas.coins-limite}, vida = ${maximo_vida} WHERE id = '${message.author.id}'`, function(err) {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 sanando en DH`)
              return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:ambulance: **${message.author}, has recuperado toda la salud.**`).setColor(0x9262FF)] })
            })
          })
        
    }
}