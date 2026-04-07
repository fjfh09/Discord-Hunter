import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

export default {
    name: "dh.excalibur",
    alias: ["dh.excalibur"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 comprando excalibur de DH`)
            if(!filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
            if(filas.excalibur===':x:') return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **Aún no conseguiste este arma**`).setColor(0x9262FF)]})
            else{
              db_discordhunter.run(`UPDATE usuarios SET arma = 15 WHERE id = '${message.author.id}'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR #2 comprando excalibur de DH`)
                return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:crossed_swords: **${message.author}, te has equipado:** ${nombres_armas_dh[15-1]}`).setColor(0x9262FF)]})
              })
            }
          })

    }
        
    }