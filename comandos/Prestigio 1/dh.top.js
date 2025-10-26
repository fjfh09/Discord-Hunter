const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.top",
    alias: ["dh.top"],

    execute(client, message, args){

        db_discordhunter.all(`SELECT * FROM usuarios`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 sacando el top de jugadores`);
            if(!filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:dash: **No hay jugadores en Discord Hunter**`).setColor(0x9262FF) ]})
            let frases = [];
            let usuarios = [];
            let niveles = [];
            let prestigio = []
            let aux1;
            let aux2;
            let marcador;
            for(var j=0 ; j<9 ; j++){
              for(var i=0 ; i<filas.length ; i++){
                if(i===0) marcador = i;
                else if(filas[marcador].nivel<filas[i].nivel) marcador = i;
                if(i===filas.length-1){
                  usuarios.push(filas[marcador].id)
                  if(filas[marcador].prestigio === 1) niveles.push(filas[marcador].nivel)
                  else if(filas[marcador].prestigio === 2) niveles.push(filas[marcador].nivel-49999)
                  else if(filas[marcador].prestigio === 3) niveles.push(filas[marcador].nivel-149999)
                  prestigio.push(filas[marcador].prestigio)
                  filas.splice(marcador, 1)
                }
              }
            }
            let embed = new Discord.EmbedBuilder()
              .setTitle(`:trophy: **TOP JUGADORES DISCORD HUNTER**`)
              //.setDescription(frases.join('\n'))
              .addFields(
                {
                    name: `:first_place: **${niveles[0]}** | ${prestigio[0]} :gem:`,
                    value: `<@${usuarios[0]}>`,
                    inline: true
                },
                {
                    name: `:second_place: ${niveles[1]} | ${prestigio[1]} :gem:`,
                    value: `<@${usuarios[1]}>`,
                    inline: true
                },
                {
                    name: `:third_place: ${niveles[2]} | ${prestigio[2]} :gem:`,
                    value: `<@${usuarios[2]}>`,
                    inline: true
                },
                {
                    name: `:medal: ${niveles[3]} | ${prestigio[3]} :gem:`,
                    value: `<@${usuarios[3]}>`,
                    inline: true
                },
                {
                    name: `:medal: ${niveles[4]} | ${prestigio[4]} :gem:`,
                    value: `<@${usuarios[4]}>`,
                    inline: true
                },
                {
                    name: `:medal: ${niveles[5]} | ${prestigio[5]} :gem:`,
                    value: `<@${usuarios[5]}>`,
                    inline: true
                },
                {
                    name: `:medal: ${niveles[6]} | ${prestigio[6]} :gem:`,
                    value: `<@${usuarios[6]}>`,
                    inline: true
                },
                {
                    name: `:medal: ${niveles[7]} | ${prestigio[7]} :gem:`,
                    value: `<@${usuarios[7]}>`,
                    inline: true
                },
                {
                    name: `:medal: ${niveles[8]} | ${prestigio[8]} :gem:`,
                    value: `<@${usuarios[8]}>`,
                    inline: true
                },
              )
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0x8c48e0);
            message.channel.send({embeds: [embed] });
          })
        
    }
}