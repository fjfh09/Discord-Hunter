const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");


const nombres_armas_dh = require("../../archivos/Documentos/Discord Hunter/armas/armas.json")

let { servidor_soporte, dh_plus, estado_server_royale, estado_royale } = require("../../Id,typ.json")

module.exports = {
    name: "+dh.royale",
    alias: ["+dh.royale"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, async (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 de DH`)
            if(!filas) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
            if(filas.estado_royale===1) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(":sunglasses: Ya estás participando en un **Battle Royale**.\n\nCuando acabes, podrás apuntarte a otro").setColor(0x9262FF)]})
            if(estado_server_royale[message.guild.id]===2) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:clock1: **Llegas tarde ${message.author}; el Battle Royale ya ha empezado**`).setColor(0x9262FF)]})
            db_discordhunter.get(`SELECT * FROM battleroyale WHERE id = '${message.guild.id}'`, (err, filas2) => {
              if(err) return console.log(err.message + ` ${message.content} ERROR #805`)
              if(!filas2) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:x: **No hay ningún Battle Royale activo ahora**\n\nTeclea **!dh.royale** para iniciarlo`).setColor(0x9262FF)]})
              for(var i=1 ; i<25 ; i++){
                if(!filas2[`usuario_${i}`]){
                  db_discordhunter.run(`UPDATE usuarios SET estado_royale = 1 WHERE id = '${message.author.id}'`, function(err) {
                    if(err) return console.log(err.message + ` ${message.content} ERROR #2 entrando en supervivencia de DH`)
                    db_discordhunter.run(`UPDATE battleroyale SET contador = ${filas2.contador+1}, usuario_${i} = '${message.author.id}' WHERE id = '${message.guild.id}'`, function(err) {
                      if(err) return console.log(err.message + ` ${message.content} ERROR #2 entrando en supervivencia de DH`)
                      message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:shield: Bienvenido al **BATTLE ROYALE**, ${message.author}`)]})
                    })
                  })
                  break;
                }
                else if(i===24) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`El **BATTLE ROYALE** está lleno ${message.author}.\n\nMe temo que deberás esperar al siguiente que se haga.`).setColor(0x9262FF)]})
              }
            })
          })

    }
}