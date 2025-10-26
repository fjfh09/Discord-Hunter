const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.boost",
    alias: ["dh.boost"],

    execute(client, message, args){

        let estructura = "__Forma de usar el comando:__ `!dh.boost [nº de coins]`\n" + "```js\n" + "[] -> Obligatorio\n" + "() -> Opcional\n" + "{} -> Aclaración\n" + "```";

        let inversion = args.join(" ")
        if(!inversion || isNaN(inversion)) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:coin: **Mmm... ¿coins?**\n\n${estructura}`).setColor(0x9262FF)]})
        inversion = parseInt(inversion)
        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
          if(err) return console.log(err.message + ` ${message.content} ERROR #1 haciendo boost de vida en DH`)
          if(!filas) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
          if(filas.coins<inversion) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          let maximo_vida = 100+(((filas.nivel)-1)*2)
          if(filas.vida<maximo_vida) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:confused: **¿Y si te curas primero, y luego te boosteas la vida?**`).setColor(0x9262FF)]})
          db_discordhunter.run(`UPDATE usuarios SET coins = ${filas.coins-inversion}, vida = ${filas.vida+(inversion/1000)} WHERE id = '${message.author.id}'`, function(err) {
            if(err) return console.log(err.message + ` ${message.content} ERROR #2 haciendo boost de vida en DH`)
            return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:ambulance: **${message.author}, has boosteado tu salud en ${inversion/1000} puntos.**`).setColor(0x9262FF)]})
          })
        })
        
    }
}