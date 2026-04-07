import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

export default {
    name: "dh.ranking",
    alias: ["dh.ranking"],

    execute(client, message, args){

        db_discordhunter.all(`SELECT * FROM ranking`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 sacando el top de supervivencia`);
            if(!filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:dash: **Ningún servidor tiene record en el modo Supervivencia**`).setColor(0x9262FF)]})
            let frases = [];
            let aux1;
            let aux2;
            let marcador;
            for(var j=0 ; j<10 ; j++){
              for(var i=0 ; i<filas.length ; i++){
                if(i===0) marcador = i;
                else if(filas[marcador].ronda<filas[i].ronda) marcador = i;
                if(i===filas.length-1){
                  frases.push(`:people_wrestling: ${filas[marcador].nombre} | :beginner: ${filas[marcador].ronda}`)
                  filas.splice(marcador, 1)
                }
              }
            }

            if (frases.length === 0) {
                return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:dash: **Ningún servidor tiene record en el modo Supervivencia**`).setColor(0x9262FF)]});
            }
            let embed = new Discord.EmbedBuilder()
              .setTitle(`:trophy: **TOP 10 SERVIDORES EN SUPERVIVENCIA DISCORD HUNTER**`)
              .setDescription(`${frases.join('\n')}`)
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xFA3761);
            message.channel.send({embeds: [embed] });
          })

    }
        
    }