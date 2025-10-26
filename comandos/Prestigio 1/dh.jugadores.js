const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.jugadores",
    alias: ["dh.jugadores"],

    execute(client, message, args){

        db_discordhunter.all(`SELECT * FROM usuarios`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 mirando el numero de jugadores`)
            if(!filas){
              let embed = new Discord.EmbedBuilder()
                .setTitle(`:mage: **JUGADORES REGISTRADOS**`)
                .addFields(
                  {
                    name: `Jugadores registrados en Discord Hunter: `,
                    value: `0`,
                    inline: false
                  }
                )
                .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
                .setColor(0xfff12b);
              return message.channel.send(embed);
            }
            let embed = new Discord.EmbedBuilder()
              .setTitle(`:mage: **JUGADORES REGISTRADOS**`)
              .addFields(
                {
                  name: `Jugadores registrados en Discord Hunter: `,
                  value: `${filas.length.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}`,
                  inline: false
                }
              )
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xfff12b);
            return message.channel.send({embeds: [embed] });
          })
        
    }
}