const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
const { ButtonStyle } = require('discord.js');
let cooldown = new Set();

module.exports = {
    name: "dh.reset",
    alias: ["dh.reset"],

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
            .setCustomId("re")
            .setLabel("Resetar")
            .setEmoji("🔄")
            .setStyle(ButtonStyle.Danger)
        )
    
    const embed = new Discord.EmbedBuilder()
    .setTitle("Estas seguro que quieres resetear tu cuenta de **DISCORD HUNTER**")
    .setColor("#FF0000")
    .setFooter({text: "El botón dejará de funcionar en 10 segundos | Creado por fjfh"})

    const m = await message.reply({ embeds: [embed], components: [row], fetchReply: true, allowedMentions: {repliedUser: false}  })
  
    const ifilter = i => i.member.id === message.member.id;

    const collector = m.createMessageComponentCollector({ filter: ifilter, time: 10000 })

    collector.on("collect", async (i) => {

        if(i.customId === "re"){
            await i.deferUpdate()

            db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
              if(err) return console.log(err.message + ` ${message.content} ERROR #1 reseteando cuenta de DH`)
              if(!filas) return i.editReply({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF)], components: [], fetchReply: true, allowedMentions: {repliedUser: false}  })
              db_discordhunter.run(`DELETE FROM usuarios WHERE id = '${message.author.id}'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR #2 reseteando cuenta de DH`)
                db_discordhunter.run(`INSERT INTO usuarios(id, vida, escudo, coins, nivel, xp, prestigio, arma, critico, defensa, logro_incursion, logro_incursion_heroica, logro_ascension, logro_desafio, estado_incursion, estado_incursion_heroica, estado_ascension, estado_supervivencia, estado_royale, estado_batalla_1, estado_duelos, estado_batalla_5, estado_desafios, puños, vara, arco, dagas, martillo, ballesta, hacha, espada, sable, katana, magia, baculo, misticos, oscuros, excalibur, lanza, tridente, casco, rayos, guadaña, armazon, prohibidos, hercules, cuartente, cetro, diario, contrato_excalibur, contrato_lanza, contrato_tridente, contrato_casco, contrato_rayos, contrato_guadaña, macro, estado_publicidad, mensaje_publicidad, auto_farmear) VALUES('${message.author.id}', 100, ':x:', 1000, 1, 0, 1, 1, 0, 0, ':x:', ':x:', ':x:', ':x:', 0, 0, 0, 0, 0, 0, 0, 0, 0, ':white_check_mark:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', '0', 0, 0, 0, 0, 0, 0, 0, 1, '---', 0)`, function(err) {
                  if(err) return console.log(err.message + ` ${message.content} ERROR #3 reseteando cuenta de DH`)
                  return i.editReply({embeds: [new Discord.EmbedBuilder().setDescription(`:hugging: Acabas de resetear tu entrada en el mundo de **DISCORD HUNTER**.\n\nRecuerda ser cuidadoso con lo que haces, hay muchos monstruos salvajes y feroces que no dudarán en atacar...`).setColor(0x9262FF)], components: [], fetchReply: true, allowedMentions: {repliedUser: false}  })
                })
              })
            })
        }
    })
        
    }
}