const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
const { ButtonStyle } = require('discord.js');
let cooldown = new Set();


/*function borrarSupervivencia() {
    db_discordhunter.run(`DROP TABLE IF EXISTS supervivencia`, function(err) {
        if (err) return console.error('Error al borrar la tabla supervivencia:', err.message);
        console.log('Tabla supervivencia borrada correctamente.');
    });
  }
*/

/*
function supervivencia() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS supervivencia (
          id TEXT PRIMARY KEY,
          vida INTEGER,
          escudo TEXT,
          daño INTEGER,
          usuario_1 TEXT,
          usuario_2 TEXT
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla supervivencia:', err.message);
      console.log('Tabla supervivencia creada correctamente.');
  });
}
*/

/*
function ranking() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS ranking (
          id TEXT PRIMARY KEY,
          ronda INTEGER,
          nombre TEXT
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla ranking:', err.message);
      console.log('Tabla ranking creada correctamente.');
  });
}
*/
/*
function battleroyale() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS battleroyale (
          id TEXT PRIMARY KEY,
          contador INTEGER,
          usuario_1 TEXT,
          usuario_2 TEXT,
          usuario_3 TEXT,
          usuario_4 TEXT,
          usuario_5 TEXT,
          usuario_6 TEXT,
          usuario_7 TEXT,
          usuario_8 TEXT,
          usuario_9 TEXT,
          usuario_10 TEXT,
          usuario_11 TEXT,
          usuario_12 TEXT,
          usuario_13 TEXT,
          usuario_14 TEXT,
          usuario_15 TEXT,
          usuario_16 TEXT,
          usuario_17 TEXT,
          usuario_18 TEXT,
          usuario_19 TEXT,
          usuario_20 TEXT,
          usuario_21 TEXT,
          usuario_22 TEXT,
          usuario_23 TEXT,
          usuario_24 TEXT
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla battleroyale:', err.message);
      console.log('Tabla battleroyale creada correctamente.');
  });
}
*/
/*
function incursiones() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS incursiones (
          numero INTEGER PRIMARY KEY,
          id TEXT,
          jugador1 TEXT,
          jugador2 TEXT,
          jugador3 TEXT
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla incursiones:', err.message);
      console.log('Tabla incursiones creada correctamente.');
  });
}
*/


/*
function batalla_1() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS batalla_1 (
          numero INTEGER PRIMARY KEY,
          servidor TEXT,
          nombre_servidor TEXT,
          canal TEXT,
          id TEXT,
          nombre TEXT,
          bonificacion INTEGER,
          pareja TEXT,
          nombre_pareja TEXT,
          canal_pareja TEXT,
          vida_1 INTEGER,
          escudo_1 INTEGER,
          arma_1 INTEGER,
          vida_2 INTEGER,
          escudo_2 INTEGER,
          arma_2 INTEGER,
          coins INTEGER,
          xp INTEGER
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla batalla_1:', err.message);
      console.log('Tabla batalla_1 creada correctamente.');
  });
}
*/

/*
function embed_noti() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS embed_noticia (
          titulo TEXT,
          descripcion TEXT,
          footer TEXT
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla embed_noticia:', err.message);
      console.log('Tabla embed_noticia creada correctamente.');
  });
}
*/

/*
function server_noti() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS server_noticia (
          idserver INTEGER,
          enviado TEXT
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla server_noticia:', err.message);
      console.log('Tabla server_noticia creada correctamente.');
  });
}
*/

module.exports = {
    name: "dh.borrar",
    alias: ["dh.borrar"],

    async execute(client, message, args){

        if (cooldown.has(message.member.id)) {
            const embed = new Discord.EmbedBuilder()
              .setTitle("Tienes que esperar 10s para ejecutar otra vez este comando")
              .setColor("#FF0000")
              .setFooter({ text: `Creado por fjfh` })
              .setTimestamp()
      
            return message.reply({ embeds: [embed], allowedMentions: {repliedUser: false}  })
          } cooldown.add(message.member.id);
      
          setTimeout(() => {
            cooldown.delete(message.member.id);
          }, 10010);

          const row = new Discord.ActionRowBuilder()
            .addComponents(
                new Discord.ButtonBuilder()
                .setCustomId("bo")
                .setLabel("Borrar")
                .setEmoji("🗑")
                .setStyle(ButtonStyle.Danger)
            )
        
        const embed = new Discord.EmbedBuilder()
        .setTitle("Estas seguro que quieres borrar tu cuenta de **DISCORD HUNTER**")
        .setColor("#FF0000")
        .setFooter({text: "El botón dejará de funcionar en 10 segundos | Creado por fjfh"})

        const m = await message.reply({ embeds: [embed], components: [row], fetchReply: true, allowedMentions: {repliedUser: false} })
      
        const ifilter = i => i.member.id === message.member.id;
    
        const collector = m.createMessageComponentCollector({ filter: ifilter, time: 10000 })

        collector.on("collect", async (i) => {

            if(i.customId === "bo"){
                await i.deferUpdate()

                db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
                    if(err) return console.log(err.message + ` ${message.content} ERROR #1 reseteando cuenta de DH`)
                    if(!filas) return i.editReply({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(`#9262FF`)], components: [], fetchReply: true, allowedMentions: {repliedUser: false}  })
                    db_discordhunter.run(`DELETE FROM usuarios WHERE id = '${message.author.id}'`, function(err) {
                      if(err) return console.log(err.message + ` ${message.content} ERROR #2 reseteando cuenta de DH`)
                      return i.editReply({embeds: [new Discord.EmbedBuilder().setDescription(`:wastebasket: **TU AVENTURA HA TERMINADO**\n\nEspero verte pronto de regreso, en los mundos de Discord Hunter.`).setColor(`#9262FF`)], components: [], fetchReply: true, allowedMentions: {repliedUser: false}  })
                    })
                  })
            }
        })
        
    }
}


//supervivencia()
//ranking()
//battleroyale()
//incursiones()
//batalla_1()
//embed_noti()