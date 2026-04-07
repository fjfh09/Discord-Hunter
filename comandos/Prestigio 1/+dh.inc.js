import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

export default {
    name: "+dh.inc",
    alias: ["+dh.inc"],

    execute(client, message, args){

        let estructura = "__Forma de usar el comando:__ `!+dh.inc [nº de la incursión]`\n" + "```js\n" + "[] -> Obligatorio\n" + "() -> Opcional\n" + "{} -> Aclaración\n" + "```";

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, async (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 entrando en incursion de 3 de DH`)
            if(!filas) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
            if(filas.estado_incursion===1) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(":sunglasses: Ya estás participando en una **INCURSIÓN**.\n\nCuando acabes, podrás apuntarte a otra").setColor(0x9262FF)]})
            if(filas.vida<=0) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:head_bandage: **No tienes salud**\n\nCúrate en la tienda`).setColor(0x9262FF)]})
        
            let incursion = args.join(" ")
        
            db_discordhunter.get(`SELECT * FROM incursiones WHERE numero = ${parseInt(incursion)}`, (err, filas2) => {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 entrando en incursion de 3 de DH`)
              if(!filas2 || (filas2.id != message.guild.id)) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:x: **No existe ninguna incursión con este número**\n\n${estructura}`).setColor(0x9262FF)]})
              if(!filas2.jugador2){
                db_discordhunter.run(`UPDATE incursiones SET jugador2 = ${message.author.id} WHERE numero = ${parseInt(incursion)}`, function(err) {
                  if(err) return console.log(err.message + ` ${message.content} ERROR #3 entrando en incursion de 3 de DH`)
                })
                db_discordhunter.run(`UPDATE usuarios SET estado_incursion = 1 WHERE id = '${message.author.id}'`, function(err) {
                  if(err) return console.log(err.message + ` ${message.content} ERROR #4 entrando en incursion de 3 de DH`)
                })
                message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:gear: Has ingresado en la **Incursion**, ${message.author}`)]})
              }
              else if(!filas2.jugador3){
                db_discordhunter.run(`UPDATE incursiones SET jugador3 = ${message.author.id} WHERE numero = ${parseInt(incursion)}`, function(err) {
                  if(err) return console.log(err.message + ` ${message.content} ERROR #5 entrando en incursion de 3 de DH`)
                })
                db_discordhunter.run(`UPDATE usuarios SET estado_incursion = 1 WHERE id = '${message.author.id}'`, function(err) {
                  if(err) return console.log(err.message + ` ${message.content} ERROR #6 entrando en incursion de 3 de DH`)
                })
                message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:gear: Has ingresado en la **Incursion**, ${message.author}`).setColor(0x9262FF)]})
              }
              else return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:frowning: Escuadra llena. No puedes unirte a la **Incursion**, ${message.author}`).setColor(0x9262FF)]})
            })
          })
        
    }
}