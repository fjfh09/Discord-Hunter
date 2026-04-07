import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

export default {
    name: "dh.hacha",
    alias: ["dh.hacha"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR 0x1 comprando hacha de DH`)
            if(!filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
            if(filas.hacha===':x:'){
              if(filas.coins<180000) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
              db_discordhunter.run(`UPDATE usuarios SET arma = 7, coins = ${filas.coins-180000}, hacha = ':white_check_mark:' WHERE id = '${message.author.id}'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR 0x3 comprando hacha de DH`)
                return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:crossed_swords: **${message.author}, has comprado:** ${nombres_armas_dh[7-1]}`).setColor(0x9262FF)]})
              })
            }
            else{
              db_discordhunter.run(`UPDATE usuarios SET arma = 7 WHERE id = '${message.author.id}'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR 0x3 comprando hacha de DH`)
                return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:crossed_swords: **${message.author}, te has equipado:** ${nombres_armas_dh[7-1]}`).setColor(0x9262FF)]})
              })
            }
          })

    }
        
    }