import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

import { servidor_soporte, dh_plus } from '../../config.js'; import state from '../../state.js';

export default {
    name: "dh.supervivencia",
    alias: ["dh.supervivencia"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, async (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 supervivencia de DH`)
            if(!filas) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)]})
        
            if(state.estado_supervivencia[message.guild.id] === 1) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(":confused: El modo **SUPERVIVENCIA** ya está activo.\n\nPara entrar a la partida, teclea: *`!+dh.sup`*").setColor(0x9262FF)]})
            if(filas.estado_supervivencia===1) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(":sunglasses: Ya estás participando en un modo **SUPERVIVENCIA**.\n\nCuando acabes, podrás apuntarte a otra").setColor(0x9262FF)]})
            if(filas.vida<=0) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:head_bandage: **No tienes salud**\n\nCúrate en la tienda`).setColor(0x9262FF)]})
        
            let bonificacion;
            if(message.guild.id===servidor_soporte) bonificacion = dh_plus;
            else bonificacion = 1;
        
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
        
            db_discordhunter.run(`INSERT INTO supervivencia(id, vida, escudo, daño, usuario_1) VALUES('${message.guild.id}', ${filas.vida}, ${escudo}, ${golpe}, '${message.author.id}')`, async function(err) {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 supervivencia de DH`)
              state.estado_supervivencia[message.guild.id] = 1;
              state.ronda_supervivencia[message.guild.id] = 1;
              message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:chains: **MODO SUPERVIVENCIA INICIADO** :chains:\n\n- La recuperacion de vida está desactivada\n- La recuperacion de escudo está desactivada\n- El cambio de arma está desactivado\n\n**(Cualquier cambio de estos realizados a lo largo del modo supervivencia, no se reflejarán en la partida)**\n\n Todo aquel que quiera unirse, deberá teclear: **!+dh.sup**\n\n Empezamos en 15 segundos...`).setColor(0x9262FF)]})
        
              db_discordhunter.run(`UPDATE usuarios SET estado_supervivencia = 1 WHERE id = '${message.author.id}'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR #3 supervivencia de DH`)
              })
        
              let villano1 = 0;
              let villano2 = 0;
              let villano3 = 0;
              let villano4 = 0;
              let villano5 = 0;
              let villano6 = 0;
              let villano7 = 0;
              let villano8 = 0;
              let villano9 = 0;
              let villano10 = 0;
        
              let vidaenemigo = 0;
              let golpeenemigo = 0;
              let vidaenemigoT;
        
              let fase_niveles = setInterval(async function() {
                db_discordhunter.get(`SELECT * FROM supervivencia WHERE id = '${message.guild.id}'`, async (err, filas2) => {
                  if(err) return console.log(err.message + ` ${message.content} ERROR #4 supervivencia de DH`)
                  if(!filas2){
                    clearInterval(fase_niveles)
                    return;
                  }
                  let dañoaliado = filas2.daño;
                  let vidaaliado = filas2.vida;
                  let escudoaliado = filas2.escudo;
                  // ----------------------------------------------------------------------------------------------
                  if(state.ronda_supervivencia[message.guild.id]>=1) vidaenemigo = vidaenemigo+500, golpeenemigo = golpeenemigo+100, villano1++;
                  if(state.ronda_supervivencia[message.guild.id]>=3) vidaenemigo = vidaenemigo+800, golpeenemigo = golpeenemigo+200, villano2++;
                  if(state.ronda_supervivencia[message.guild.id]>=6) vidaenemigo = vidaenemigo+1200, golpeenemigo = golpeenemigo+320, villano3++;
                  if(state.ronda_supervivencia[message.guild.id]>=9) vidaenemigo = vidaenemigo+1700, golpeenemigo = golpeenemigo+580, villano4++;
                  if(state.ronda_supervivencia[message.guild.id]>=12) vidaenemigo = vidaenemigo+2300, golpeenemigo = golpeenemigo+850, villano5++;
                  if(state.ronda_supervivencia[message.guild.id]>=15) vidaenemigo = vidaenemigo+3000, golpeenemigo = golpeenemigo+1300, villano6++;
                  if(state.ronda_supervivencia[message.guild.id]>=18) vidaenemigo = vidaenemigo+6000, golpeenemigo = golpeenemigo+1800, villano7++;
                  if(state.ronda_supervivencia[message.guild.id]>=21) vidaenemigo = vidaenemigo+10000, golpeenemigo = golpeenemigo+2000, villano8++;
                  if(state.ronda_supervivencia[message.guild.id]>=24) vidaenemigo = vidaenemigo+15000, golpeenemigo = golpeenemigo+2800, villano9++;
                  if(state.ronda_supervivencia[message.guild.id]>=27) vidaenemigo = vidaenemigo+30000, golpeenemigo = golpeenemigo+4000, villano10++;
        
                  vidaenemigoT = vidaenemigo
                  do{
                    vidaenemigoT = vidaenemigoT-dañoaliado
                    if(vidaenemigoT<=0){
                      let servericon = message.guild.iconURL({ dynamic: true });
                      let embed = new Discord.EmbedBuilder()
                        .setDescription(`**:white_check_mark: SUPERVIVENCIA (RONDA ${state.ronda_supervivencia[message.guild.id]}) :crossed_swords:**`)
                        .setColor(0x61ff8e)
                        .setThumbnail(servericon)
                        .addFields(
                            {
                                name: '**Vida del equipo enemigo:**',
                                value: `0`,
                                inline: true
                            },
                            {
                                name: '**Daño del equipo enemigo:**',
                                value: `${golpeenemigo}`,
                                inline: true
                            },
                            {
                              name: "**--------------------------------**",
                              value: "---------------------------------",
                              inline: false
                          },
                            {
                                name: "Nivel 1: ",
                                value: `${villano1} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 2: ",
                                value: `${villano2} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 3: ",
                                value: `${villano3} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 4: ",
                                value: `${villano4} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 5: ",
                                value: `${villano5} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 6: ",
                                value: `${villano6} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 7: ",
                                value: `${villano7} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 8: ",
                                value: `${villano8} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 9: ",
                                value: `${villano9} enemigos`,
                                inline: true
                            },
                            {
                                name: "Nivel 10: ",
                                value: `${villano10} enemigos`,
                                inline: true
                            },
                            {
                              name: "**--------------------------------**",
                              value: "---------------------------------",
                              inline: false
                          },
                            {
                                name: '**Vida equipo:** ',
                                value: `${vidaaliado.toFixed(2)}`,
                                inline: true
                            },
                            {
                                name: '**Escudo equipo:** ',
                                value: `${escudoaliado}`,
                                inline: true
                            },
                            {
                                name: '**Daño equipo:** ',
                                value: `${dañoaliado.toFixed(2)}`,
                                inline: true
                            },
                        )
                      await message.channel.send({ embeds: [embed]})
                      state.ronda_supervivencia[message.guild.id] = state.ronda_supervivencia[message.guild.id]+1;
                      db_discordhunter.run(`UPDATE supervivencia SET vida = ${vidaaliado}, escudo = ${escudoaliado} WHERE id = '${message.guild.id}'`, function(err) {
                        if(err) return console.log(err.message + ` ${message.content} ERROR #5 supervivencia de DH`)
                        setTimeout(async function() { message.channel.send(`**:small_red_triangle_down: INICIANDO SIGUIENTE RONDA ...**`) }, 1500);
                      })
                    }
                    else{
                      if(escudoaliado<=0){
                        escudoaliado = 0
                        vidaaliado = vidaaliado - golpeenemigo;
                        if(vidaaliado<=0){
                          let ronda_alcanzada = state.ronda_supervivencia[message.guild.id];
                          let servericon = message.guild.iconURL({ dynamic: true });
                          let embed = new Discord.EmbedBuilder()
                            .setDescription(`**:no_entry: SUPERVIVENCIA (RONDA ${state.ronda_supervivencia[message.guild.id]}) :crossed_swords:**`)
                            .setColor(0xff6161)
                            .setThumbnail(servericon)
                            .addFields(
                                {
                                    name: '**Vida del equipo enemigo:**',
                                    value: `${vidaenemigoT}`,
                                    inline: true
                                },
                                {
                                    name: '**Daño del equipo enemigo:**',
                                    value: `${golpeenemigo}`,
                                    inline: true
                                },
                                {
                                  name: "**--------------------------------**",
                                  value: "---------------------------------",
                                  inline: false
                              },
                                {
                                    name: "Nivel 1: ",
                                    value: `${villano1} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 2: ",
                                    value: `${villano2} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 3: ",
                                    value: `${villano3} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 4: ",
                                    value: `${villano4} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 5: ",
                                    value: `${villano5} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 6: ",
                                    value: `${villano6} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 7: ",
                                    value: `${villano7} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 8: ",
                                    value: `${villano8} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 9: ",
                                    value: `${villano9} enemigos`,
                                    inline: true
                                },
                                {
                                    name: "Nivel 10: ",
                                    value: `${villano10} enemigos`,
                                    inline: true
                                },
                                {
                                  name: "**--------------------------------**",
                                  value: "---------------------------------",
                                  inline: false
                              },
                                {
                                    name: '**Vida equipo:** ',
                                    value: `0`,
                                    inline: true
                                },
                                {
                                    name: '**Escudo equipo:** ',
                                    value: `0`,
                                    inline: true
                                },
                                {
                                    name: '**Daño equipo:** ',
                                    value: `${dañoaliado}`,
                                    inline: true
                                },
                            )
                          await message.channel.send({ embeds: [embed]});
                          state.estado_supervivencia[message.guild.id] = 0;
                          clearInterval(fase_niveles)
                          setTimeout(async function() {
                            message.channel.send(`**HASTA AQUI VUESTRA SUPERVIVENCIA :skull_crossbones:**\n\n**Vuestra recompensa será añadida.**`)
                            for(var i=1 ; i<=1800 ; i++){
                              if(filas2[`usuario_${i}`] && (filas2[`usuario_${i}`]!=null || filas2[`usuario_${i}`]!=undefined)){
                                await recompensa_supervivencia(filas2[`usuario_${i}`], state.ronda_supervivencia[message.guild.id], bonificacion)
                              }
                            }
                            db_discordhunter.run(`DELETE FROM supervivencia WHERE id = '${message.guild.id}'`, function(err) {
                              if(err) return console.log(err.message + ` ${message.content} ERROR #6 supervivencia de DH`)
                            })
        
                            db_discordhunter.get(`SELECT * FROM ranking WHERE id = '${message.guild.id}'`, (err, filas3) => {
                              if(err) return console.log(err.message + ` ${message.content} ERROR #7 supervivencia de DH`)
                              if(filas3){
                                if(filas3.ronda < ronda_alcanzada){
                                  db_discordhunter.run(`UPDATE ranking SET ronda = ${ronda_alcanzada}, nombre = '${message.guild.name}' WHERE id = '${message.guild.id}'`, function(err) {
                                    if(err) return console.log(err.message + ` ${message.content} ERROR #8 supervivencia de DH`)
                                  })
                                }
                              }
                              else{
                                db_discordhunter.run(`INSERT INTO ranking(id, ronda, nombre) VALUES('${message.guild.id}', ${ronda_alcanzada}, '${message.guild.name}')`, function(err) {
                                  if(err) return console.log(err.message + ` ${message.content} ERROR #9 supervivencia de DH`)
                                })
                              }
                            })
                            clearInterval(fase_niveles)
                            state.estado_supervivencia[message.guild.id] = 0;
                            return;
                          }, 1500);
                        }
                      }
                      else{
                        escudoaliado = escudoaliado - golpeenemigo
                        if(escudoaliado<=0) escudoaliado = 0;
                      }
                    }
                  }while(vidaaliado>0 && vidaenemigoT>0);
                });
              }, 15000)
            })
          })


          function recompensa_supervivencia(usuario, ronda, bonificacion){
            db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${usuario}'`, async (err, filas) => {
              if(err) return;
              if(!filas) return
              db_discordhunter.run(`UPDATE usuarios SET coins = ${filas.coins+(ronda*1000*bonificacion)}, xp = ${filas.xp+(ronda*100*bonificacion)}, estado_supervivencia = 0 WHERE id = '${usuario}'`, function(err) {
                if(err) return;
              })
            })
          }

    }
}