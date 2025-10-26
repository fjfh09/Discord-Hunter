const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.diario",
    alias: ["dh.diario"],

    execute(client, message, args){

        let fecha = Date.now();
  db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
    if(err) return console.log(err.message + ` ${message.content} ERROR #1 canjeando el diario de DH`)
    if(!filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)] })
    let anterior = parseInt(filas.diario)
    if((fecha-anterior)<86400000) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **Debes dejar que pase 1 día desde la última vez que lo pediste**\n\n__Tiempo restante:__ ${T_convertor(86400000-(fecha-anterior))}`).setColor(0x9262FF)] })
    db_discordhunter.run(`UPDATE usuarios SET coins = ${filas.coins+500}, diario = '${fecha}' WHERE id = '${message.author.id}'`, function(err) {
      if(err) return console.log(err.message + ` ${message.content} ERROR #2 canjeando el diario de DH`)
      return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:moneybag: **${message.author}, has obtenido tus 500 coins diarias**`).setColor(0x9262FF)] })
    })
  })
        
    }
}

function T_convertor(ms){
    let años = Math.floor((ms) / (1000 * 60 * 60 * 24 * 365));
    let meses = Math.floor(((ms) % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    let dias = Math.floor(((ms) % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
      let horas = Math.floor(((ms) % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutos = Math.floor(((ms) % (1000 * 60 * 60)) / (1000 * 60));
    let segundos = Math.floor(((ms) % (1000 * 60)) / 1000);
  
      let final = ""
    if(años > 0) final += años > 1 ? `${años} años, ` : `${años} año, `
    if(meses > 0) final += meses > 1 ? `${meses} meses, ` : `${meses} mes, `
    if(dias > 0) final += dias > 1 ? `${dias} dias, ` : `${dias} dia, `
    if(horas > 0) final += horas > 1 ? `${horas} horas, ` : `${horas} hora, `
    if(minutos > 0) final += minutos > 1 ? `${minutos} minutos ` : `${minutos} minuto `
    if(segundos > 0) final += segundos > 1 ? `${segundos} segundos` : `${segundos} segundo`
    return final
  };