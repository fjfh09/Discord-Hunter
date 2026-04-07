import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");


import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

import { servidor_soporte, dh_plus } from '../../config.js'; import state from '../../state.js';

export default {
    name: "+dh.sup",
    alias: ["+dh.sup"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, async (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 entrando en supervivencia de DH`)
            if(!filas) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
        
            if(!state.estado_supervivencia[message.guild.id] || state.estado_supervivencia[message.guild.id]===0) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(":confused: El modo **Supervivencia** no está activo.\n\nPara activarlo, teclea: *`!dh.supervivencia`*").setColor(0x9262FF)]})
            if(filas.estado_supervivencia===1) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(":sunglasses: Ya estás participando en un modo **Supervivencia**.\n\nCuando acabes, podrás apuntarte a otra.").setColor(0x9262FF)]})
            if(filas.vida<=0) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:head_bandage: **No tienes salud. Cúrate en la tienda**`).setColor(0x9262FF)]})
        
            let escudo;
            if(filas.escudo===":x:") escudo = 0;
            if(filas.escudo==="Madera") escudo = 100;
            if(filas.escudo==="Acero") escudo = 500;
            if(filas.escudo==="Bronce") escudo = 1000;
            if(filas.escudo==="Plata") escudo = 6000;
            if(filas.escudo==="Oro") escudo = 20000;
            if(filas.escudo==="Platino") escudo = 50000;
            if(filas.escudo==="Diamante") escudo = 100000;
            if(filas.escudo==="Divina") escudo = 500000;
        
            let golpe;
            if(filas.arma===1) golpe = 50;
            if(filas.arma===2) golpe = 70;
            if(filas.arma===3) golpe = 120;
            if(filas.arma===4) golpe = 190;
            if(filas.arma===5) golpe = 240;
            if(filas.arma===6) golpe = 340;
            if(filas.arma===7) golpe = 400;
            if(filas.arma===8) golpe = 480;
            if(filas.arma===9) golpe = 600;
            if(filas.arma===10) golpe = 750;
            if(filas.arma===11) golpe = 900;
            if(filas.arma===12) golpe = 1150;
            if(filas.arma===13) golpe = 2500;
            if(filas.arma===14) golpe = 4500;
            if(filas.arma===15) golpe = 7000;
            if(filas.arma===16) golpe = 7000;
            if(filas.arma===17) golpe = 11000;
            if(filas.arma===18) golpe = 11000;
            if(filas.arma===19) golpe = 11000;
            if(filas.arma===20) golpe = 15000;
            if(filas.arma===21) golpe = 18000;
            if(filas.arma===22) golpe = 25000;
            if(filas.arma===23) golpe = 30000;
            if(filas.arma===24) golpe = 40000;
            if(filas.arma===25) golpe = 50000;
        
            db_discordhunter.get(`SELECT * FROM supervivencia WHERE id = '${message.guild.id}'`, async (err, filas2) => {
              if(err) return console.log(err.message + ` ${message.content} ERROR #1 entrando en supervivencia de DH`)
              for(var i=1 ; i<=1800 ; i++){
                if(!filas2[`usuario_${i}`]){
                  db_discordhunter.run(`UPDATE usuarios SET estado_supervivencia = 1 WHERE id = '${message.author.id}'`, function(err) {
                    if(err) return console.log(err.message + ` ${message.content} ERROR #2 entrando en supervivencia de DH`)
                    db_discordhunter.get(`SELECT * FROM supervivencia WHERE id = '${message.guild.id}'`, (err, filas3) => {
                      if(err) return console.log(err.message + ` ${message.content} ERROR #3 entrando en supervivencia de DH`)
                      db_discordhunter.run(`UPDATE supervivencia SET usuario_${i} = '${message.author.id}', vida = ${filas3.vida+filas.vida}, escudo = ${filas3.escudo+escudo}, daño = ${filas3.daño+golpe} WHERE id = '${message.guild.id}'`, function(err) {
                        if(err) return console.log(err.message + ` ${message.content} ERROR #4 entrando en supervivencia de DH`)
                        message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:shield: Bienvenido al modo **SUPERVIVENCIA**, ${message.author}`).setColor(0x9262FF)]})
                        if(!filas2[`usuario_${i+1}`]){
                          db_discordhunter.run(`ALTER TABLE supervivencia ADD usuario_${i+1} TEXT`, function(err) {
                            if(err) return console.log(err.message + ` ERROR #5 entrando en supervivencia de DH`)
                          })
                        }
                      })
                    })
                  })
                  break;
                }
                else if(i===1800) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`Este modo **SUPERVIVENCIA** se ha llenado ${message.author}.\n\nMe temo que deberás esperarte a otro para poder participar.`).setColor(0x9262FF)]})
              }
            })
          })

    }
}