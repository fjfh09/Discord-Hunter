import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
import { ButtonStyle } from 'discord.js';

import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

export default {
    name: "dh.estado",
    alias: ["dh.estado"],

    execute(client, message, args){

        const atras = new Discord.ButtonBuilder()
                    .setCustomId('e_atras')
                    .setLabel("⏪")
                    .setDisabled(true)
                    .setStyle(ButtonStyle.Primary);

                const alante = new Discord.ButtonBuilder()
                    .setCustomId('e_alante')
                    .setLabel("⏩")
                    .setStyle(ButtonStyle.Success);

                const navegacion = new Discord.ActionRowBuilder()
                    .addComponents(atras, alante);

        let estructura = "__Forma de usar el comando:__ `!dh.estado`\n" + "```js\n" + "[] -> Obligatorio\n" + "() -> Opcional\n" + "{} -> Aclaración\n" + "```";

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, async (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 viendo estado del usuario`)
            if(!filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(`#9262FF`)]})
            let nivel_mostrar = filas.nivel;
            if(filas.prestigio === 2) nivel_mostrar = nivel_mostrar-49999;
            else if(filas.prestigio === 3) nivel_mostrar = nivel_mostrar-149999;
            let vidanormal = 100+((filas.nivel-1)*2);
            let limitexp = 100+(20*(filas.nivel-1));
            let embed = new Discord.EmbedBuilder()
              .setTitle(`:newspaper2: **Estadisticas del personaje** :newspaper2:`)
              .setColor("#6e5496")
              .setThumbnail(message.author.avatarURL())
              .addFields(
                {
                    name: "Jugador: ",
                    value: `<@${message.author.id}>`,
                    inline: true
                },
                {
                    name: "Nivel: ",
                    value: `${nivel_mostrar.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}`,
                    inline: true
                },
                {
                    name: "Prestigio: ",
                    value: `${filas.prestigio}`,
                    inline: true
                },
                {
                    name: "XP: ",
                    value: `${filas.xp.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}/${limitexp.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}`,
                    inline: true
                },
                {
                    name: "Vida: ",
                    value: `${filas.vida.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}/${vidanormal.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}`,
                    inline: true
                },
                {
                    name: "Escudo: ",
                    value: `${filas.escudo}`,
                    inline: true
                },
                {
                    name: "Arma: ",
                    value: `${nombres_armas_dh[filas.arma-1]}`,
                    inline: true
                },
                {
                    name: "Coins: ",
                    value: `${filas.coins.toLocaleString('es-ES', { useGrouping: true, maximumFractionDigits: 2 })}`,
                    inline: true
                },
                {
                    name: "**--------------------------------**",
                    value: "---------------------------------",
                    inline: false
                },
                {
                    name: "Trofeo de incursion: ",
                    value: `${filas.logro_incursion}`,
                    inline: false
                },
                {
                    name: "Trofeo de incursion heroica: ",
                    value: `${filas.logro_incursion_heroica}`,
                    inline: false
                },
                {
                    name: "Trofeo de ascension: ",
                    value: `${filas.logro_ascension}`,
                    inline: false
                },
                {
                    name: "Trofeo de desafio: ",
                    value: `${filas.logro_desafio}`,
                    inline: false
                },
              )
              .setFooter({ text: "Un resumen de las estadisticas de tu personaje", iconURL: client.user.displayAvatarURL() });
            let mensaje = await message.channel.send({ embeds: [embed], components: [navegacion]  }).then(m => {
              db_discordhunter.run(`UPDATE usuarios SET canal_estadisticas = '${m.channel.id}', mensaje_estadisticas = '${m.id}', pagina_estadisticas = 1 WHERE id = '${message.author.id}'`, async function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR #2 viendo estado del usuario`)
              });
            })
          })

    }
}