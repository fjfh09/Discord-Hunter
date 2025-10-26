const { SlashCommandBuilder } = require("@discordjs/builders")
const sharp = require('sharp');
const wait = require('node:timers/promises').setTimeout;
const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
const { ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
    .setName("dh_ayuda")
    .setDescription("Mi comando de ayuda"),

    async run(client, int){
        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${int.member.id}'`, async (err, filas) => {
            if (err) return console.log(err.message + ` ERROR #1 de DH`)
            int.reply({ embeds: [new Discord.EmbedBuilder().setDescription("Comando de Ayuda")]}).then(m => setTimeout(() => m.delete(), 5000))
            if (!filas) {
                let embed = new Discord.EmbedBuilder()
                    .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
                    .setDescription('Para ver todas las páginas de ayuda, primero debes crearte un personaje con el primer comando que te aparece justo debajo\n\n' +
                        '```\n' +
                        '!dh.crear      ➢ Crea un personaje\n' +
                        '!dh.reset      ➢ Reinicia tu personaje\n' +
                        '!dh.borrar     ➢ Borra tu personaje\n' +
                        '!dh.estado     ➢ Consulta tu estado\n' +
                        '!dh.jugadores  ➢ ¿Cuántas personas juegan?\n' +
                        '!dh.top        ➢ Top 10 de jugadores\n' +
                        '!dh.ranking    ➢ Top 10 de Supervivencia\n' +
                        '!dh.tienda     ➢ Visita la tienda\n' +
                        '!dh.armero     ➢ Visita al armero\n' +
                        '!dh.mezclar    ➢ Usa la Mesa de Mezclas\n' +
                        '!ping          ➢ Te doy mi ping\n' +
                        '!bot           ➢ Mi información\n' +
                        '/logs          ➢ Activa el Registro de Auditoria\n' +
                        '```')
                    .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
                    .setColor(0x9262FF);
                return int.channel.send({ embeds: [embed] })
            }
            else {
                const atras = new Discord.ButtonBuilder()
                    .setCustomId('a_atras')
                    .setLabel("⏪")
                    .setDisabled(true)
                    .setStyle(ButtonStyle.Primary);

                const alante = new Discord.ButtonBuilder()
                    .setCustomId('a_alante')
                    .setLabel("⏩")
                    .setStyle(ButtonStyle.Success);

                const navegacion = new Discord.ActionRowBuilder()
                    .addComponents(atras, alante);

                let embed = new Discord.EmbedBuilder()
                    .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
                    .setDescription('Adéntrate en este mundo con fantásticos seres y peligrosas amenazas...\n\n' +
                        '__**INFORMACIÓN**__\n' +
                        '```\n' +
                        '!dh.crear      ➢ Crea un personaje\n' +
                        '!dh.reset      ➢ Reinicia tu personaje\n' +
                        '!dh.borrar     ➢ Borra tu personaje\n' +
                        '!dh.estado     ➢ Consulta tu estado\n' +
                        '!dh.jugadores  ➢ ¿Cuántas personas juegan?\n' +
                        '!dh.top        ➢ Top 10 de jugadores\n' +
                        '!dh.ranking    ➢ Top 10 de Supervivencia\n' +
                        '!dh.tienda     ➢ Visita la tienda\n' +
                        '!dh.armero     ➢ Visita al armero\n' +
                        '!dh.mezclar    ➢ Usa la Mesa de Mezclas\n' +
                        '!ping          ➢ Te doy mi ping\n' +
                        '!bot           ➢ Mi información\n' +
                        '/logs          ➢ Activa el Registro de Auditoria\n' +
                        '```\n' +
                        `Obtendreis doble de experiencia si jugais en el servidor soporte. ||  Invitacion: **[Click Aquí](https://discord.gg/JxaW7wn)**`)
                    .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
                    .setColor(0x9262FF)
                    .setFooter({ text: `Sección de comandos: Información || Pág 1/5` });
                let mensaje = await int.channel.send({ embeds: [embed], components: [navegacion] }).then(m => {
                    db_discordhunter.run(`UPDATE usuarios SET canal_ayuda = '${m.channel.id}', mensaje_ayuda = '${m.id}', pagina_ayuda = 1 WHERE id = '${int.member.id}'`, async function (err) {
                        if (err) return console.log(err.message + `ERROR #2 viendo estado del usuario`)
                    });
                })
            } 
        })
    }
}
