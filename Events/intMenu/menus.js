import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
import { ButtonStyle } from 'discord.js';
import { clientId } from '../../config.js';
import nombres_armas_dh from '../../archivos/Documentos/Discord Hunter/armas/armas.json' with { type: 'json' };

export default {
  name: "interactionCreate",
  once: false,
  async execute(client, interaction) {
    if (interaction.isButton()) {

      let user = interaction.user

      let mensaje = interaction.message.id;

      if (interaction.customId === "e_atras") {

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${user.id}'`, async (err, filas) => {
          if (filas.mensaje_estadisticas !== mensaje) {
            return interaction.reply({content: "No es tu menu", ephemeral: true});
          }
          if (!filas) {
            return interaction.deferUpdate()
          }
          if ((filas.pagina_estadisticas - 1) < 1) return;
          if (filas.mensaje_estadisticas === mensaje) {
            let nivel_mostrar = filas.nivel;
            if (filas.prestigio === 2) nivel_mostrar = nivel_mostrar - 49999;
            else if (filas.prestigio === 3) nivel_mostrar = nivel_mostrar - 149999;
            let vidanormal = 100 + ((filas.nivel - 1) * 2);
            let limitexp = 100 + (20 * (filas.nivel - 1));
            let embed_1 = new Discord.EmbedBuilder()
              .setTitle(`:newspaper2: **Estadisticas del personaje** :newspaper2:`)
              .setColor(0x6e5496)
              .setThumbnail(user.avatarURL())
              .addFields(
                {
                  name: "Jugador: ",
                  value: `<@${user.id}>`,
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
                  value: `${nombres_armas_dh[filas.arma - 1]}`,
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
            let embed_2 = new Discord.EmbedBuilder()
              .setTitle(`💼 **Inventario de armas** 💼`)
              .setColor(0xa66c42)
              .setThumbnail(user.avatarURL())
              .addFields(
                {
                  name: `Puños: `,
                  value: `${filas.puños}`,
                  inline: true
                },
                {
                  name: `Vara: `,
                  value: `${filas.vara}`,
                  inline: true
                },
                {
                  name: `Arco: `,
                  value: `${filas.arco}`,
                  inline: true
                },
                {
                  name: `Dagas: `,
                  value: `${filas.dagas}`,
                  inline: true
                },
                {
                  name: `Martillo: `,
                  value: `${filas.martillo}`,
                  inline: true
                },
                {
                  name: `Ballesta: `,
                  value: `${filas.ballesta}`,
                  inline: true
                },
                {
                  name: `Hacha: `,
                  value: `${filas.hacha}`,
                  inline: true
                },
                {
                  name: `Espada: `,
                  value: `${filas.espada}`,
                  inline: true
                },
                {
                  name: `Sable: `,
                  value: `${filas.sable}`,
                  inline: true
                },
                {
                  name: `Katana: `,
                  value: `${filas.katana}`,
                  inline: true
                },
                {
                  name: `Magia: `,
                  value: `${filas.magia}`,
                  inline: true
                },
                {
                  name: `Báculo: `,
                  value: `${filas.baculo}`,
                  inline: true
                },
                {
                  name: `Poderes Místicos: `,
                  value: `${filas.misticos}`,
                  inline: true
                },
                {
                  name: `Poderes Oscuros: `,
                  value: `${filas.oscuros}`,
                  inline: true
                },
              )
              .setFooter({ text: "Todo el inventario de tu personaje", iconURL: client.user.displayAvatarURL() });
            let embed_3 = new Discord.EmbedBuilder()
              .setTitle(`:sparkles: **Armas míticas** :sparkles:`)
              .setColor(0x81DAF5)
              .setThumbnail(user.avatarURL())
              .addFields(
                {
                  name: `Espada de Excalibur: `,
                  value: `${filas.excalibur} (*!dh.excalibur*)`,
                  inline: true
                },
                {
                  name: `Lanza de Ares: `,
                  value: `${filas.lanza} (*!dh.lanza*)`,
                  inline: true
                },
                {
                  name: `Tridente de Poseidon: `,
                  value: `${filas.tridente} (*!dh.tridente*)`,
                  inline: true
                },
                {
                  name: `Casco de Hades: `,
                  value: `${filas.casco} (*!dh.casco*)`,
                  inline: true
                },
                {
                  name: `Rayos de Zeus: `,
                  value: `${filas.rayos} (*!dh.rayos*)`,
                  inline: true
                },
                {
                  name: `Guadaña de Cronos: `,
                  value: `${filas.guadaña} (*!dh.guadaña*)`,
                  inline: true
                },
              )
              .setFooter({ text: "La forma de conseguir estas armas es un secreto...", iconURL: client.user.displayAvatarURL() });

            await interaction.deferUpdate()
            const atras = new Discord.ButtonBuilder()
                    .setCustomId('e_atras')
                    .setLabel("⏪")
                    .setDisabled(filas.pagina_estadisticas === 2)
                    .setStyle(ButtonStyle.Primary);

                const alante = new Discord.ButtonBuilder()
                    .setCustomId('e_alante')
                    .setLabel("⏩")
                    .setDisabled(false)
                    .setStyle(ButtonStyle.Success);

                const navegacion = new Discord.ActionRowBuilder()
                    .addComponents(atras, alante);
            if (filas.pagina_estadisticas === 2) {
              let cambio = interaction.message.edit({ embeds: [embed_1], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_estadisticas = 1 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #2 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_estadisticas === 3) {
              let cambio = interaction.message.edit({ embeds: [embed_2], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_estadisticas = 2 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #3 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_estadisticas === 4) {
              let cambio = interaction.message.edit({ embeds: [embed_3], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_estadisticas = 3 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #4 viendo estado del usuario`)
                });
              })
            }
          }
        });
      }

      if (interaction.customId === "e_alante") {

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${user.id}'`, async (err, filas) => {
          if (filas.mensaje_estadisticas !== mensaje) {
            return interaction.reply({content: "No es tu menu", ephemeral: true});
          }
          if (!filas) {
            return interaction.deferUpdate()
          }
          if ((filas.pagina_estadisticas + 1) > 4) return;
          if (filas.mensaje_estadisticas === mensaje) {
            let embed_2 = new Discord.EmbedBuilder()
              .setTitle(`💼 **Inventario de armas** 💼`)
              .setColor(0xa66c42)
              .setThumbnail(user.avatarURL())
              .addFields(
                {
                  name: `Puños: `,
                  value: `${filas.puños}`,
                  inline: true
                },
                {
                  name: `Vara: `,
                  value: `${filas.vara}`,
                  inline: true
                },
                {
                  name: `Arco: `,
                  value: `${filas.arco}`,
                  inline: true
                },
                {
                  name: `Dagas: `,
                  value: `${filas.dagas}`,
                  inline: true
                },
                {
                  name: `Martillo: `,
                  value: `${filas.martillo}`,
                  inline: true
                },
                {
                  name: `Ballesta: `,
                  value: `${filas.ballesta}`,
                  inline: true
                },
                {
                  name: `Hacha: `,
                  value: `${filas.hacha}`,
                  inline: true
                },
                {
                  name: `Espada: `,
                  value: `${filas.espada}`,
                  inline: true
                },
                {
                  name: `Sable: `,
                  value: `${filas.sable}`,
                  inline: true
                },
                {
                  name: `Katana: `,
                  value: `${filas.katana}`,
                  inline: true
                },
                {
                  name: `Magia: `,
                  value: `${filas.magia}`,
                  inline: true
                },
                {
                  name: `Báculo: `,
                  value: `${filas.baculo}`,
                  inline: true
                },
                {
                  name: `Poderes Místicos: `,
                  value: `${filas.misticos}`,
                  inline: true
                },
                {
                  name: `Poderes Oscuros: `,
                  value: `${filas.oscuros}`,
                  inline: true
                },
              )
              .setFooter({ text: "Todo el inventario de tu personaje", iconURL: client.user.displayAvatarURL() });
            let embed_3 = new Discord.EmbedBuilder()
              .setTitle(`:sparkles: **Armas míticas** :sparkles:`)
              .setColor(0x81DAF5)
              .setThumbnail(user.avatarURL())
              .addFields(
                {
                  name: `Espada de Excalibur: `,
                  value: `${filas.excalibur} (*!dh.excalibur*)`,
                  inline: true
                },
                {
                  name: `Lanza de Ares: `,
                  value: `${filas.lanza} (*!dh.lanza*)`,
                  inline: true
                },
                {
                  name: `Tridente de Poseidon: `,
                  value: `${filas.tridente} (*!dh.tridente*)`,
                  inline: true
                },
                {
                  name: `Casco de Hades: `,
                  value: `${filas.casco} (*!dh.casco*)`,
                  inline: true
                },
                {
                  name: `Rayos de Zeus: `,
                  value: `${filas.rayos} (*!dh.rayos*)`,
                  inline: true
                },
                {
                  name: `Guadaña de Cronos: `,
                  value: `${filas.guadaña} (*!dh.guadaña*)`,
                  inline: true
                },
              )
              .setFooter({ text: "La forma de conseguir estas armas es un secreto...", iconURL: client.user.displayAvatarURL() });

            let nombre_armazon;
            let estado_armazon;

            let nombre_prohibidos;
            let estado_prohibidos;

            let nombre_hercules;
            let estado_hercules;

            let nombre_cuartente;
            let estado_cuartente;

            let nombre_cetro;
            let estado_cetro;

            if (filas.armazon === ":white_check_mark:") {
              nombre_armazon = `Armazón Legendario:`;
              estado_armazon = `:white_check_mark: (*!dh.armazon*)`;
            }
            else {
              nombre_armazon = `:question::question::question:`;
              estado_armazon = `:question::question::question:`;
            }
            if (filas.prohibidos === ":white_check_mark:") {
              nombre_prohibidos = `Poderes Prohibidos:`;
              estado_prohibidos = `:white_check_mark: (*!dh.prohibidos*)`;
            }
            else {
              nombre_prohibidos = `:question::question::question:`;
              estado_prohibidos = `:question::question::question:`;
            }
            if (filas.hercules === ":white_check_mark:") {
              nombre_hercules = `Espada de Hércules:`;
              estado_hercules = `:white_check_mark: (*!dh.hercules*)`;
            }
            else {
              nombre_hercules = `:question::question::question:`;
              estado_hercules = `:question::question::question:`;
            }
            if (filas.cuartente === ":white_check_mark:") {
              nombre_cuartente = `Cuartente Oscuro:`;
              estado_cuartente = `:white_check_mark: (*!dh.cuartente*)`;
            }
            else {
              nombre_cuartente = `:question::question::question:`;
              estado_cuartente = `:question::question::question:`;
            }
            if (filas.cetro === ":white_check_mark:") {
              nombre_cetro = `El Cetro:`;
              estado_cetro = `:white_check_mark: (*!dh.cetro*)`;
            }
            else {
              nombre_cetro = `:question::question::question:`;
              estado_cetro = `:question::question::question:`;
            }

            let embed_4 = new Discord.EmbedBuilder()
              .setTitle(`:book: **Mesa de mezclas** :crystal_ball:`)
              .setColor(0x81DAF5)
              .setThumbnail(user.avatarURL())
              .setDescription(`${estado_armazon} ${nombre_armazon}\n${estado_prohibidos} ${nombre_prohibidos}\n${estado_hercules} ${nombre_hercules}\n${estado_cuartente} ${nombre_cuartente}\n${estado_cetro} ${nombre_cetro}`)
              .setFooter({ text: "Vos mos reperio maxime potens miscet nisi in universum hic...", iconURL: client.user.displayAvatarURL() });

            interaction.deferUpdate()
            const atras = new Discord.ButtonBuilder()
            .setCustomId('e_atras')
            .setLabel("⏪")
            .setDisabled(false)
            .setStyle(ButtonStyle.Primary);

        const alante = new Discord.ButtonBuilder()
            .setCustomId('e_alante')
            .setLabel("⏩")
            .setDisabled(filas.pagina_estadisticas === 3)
            .setStyle(ButtonStyle.Success);

        const navegacion = new Discord.ActionRowBuilder()
            .addComponents(atras, alante);
            if (filas.pagina_estadisticas === 1) {
              let cambio = interaction.message.edit({ embeds: [embed_2], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_estadisticas = 2 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #2 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_estadisticas === 2) {
              let cambio = interaction.message.edit({ embeds: [embed_3], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_estadisticas = 3 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #3 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_estadisticas === 3) {
              let cambio = interaction.message.edit({ embeds: [embed_4], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_estadisticas = 4 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #4 viendo estado del usuario`)
                });
              })
            }
          }
        });

      }

      if (interaction.customId === "a_atras") {

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${user.id}'`, async (err, filas) => {
          if (filas.mensaje_ayuda !== mensaje) {
            return interaction.reply({content: "No es tu menu", ephemeral: true});
          }
          if (!filas){
            return interaction.deferUpdate()
          }
          if ((filas.pagina_ayuda - 1) < 1) return;
          if (filas.mensaje_ayuda === mensaje) {
            let frase_3;
            if (filas.prestigio < 2) {
              frase_3 = "?????????????????????????????????";
            }
            else {
              frase_3 = '!dh.baluarte       ➢ Derrota a un Dios\n' +
                '!dh.ascension      ➢ Lucha con todos los Dioses\n' +
                '!dh.desafio        ➢ Reto de agilidad\n' +
                '!dh.destino        ➢ Enfréntate a tu destino\n' +
                '!dh.duelo          ➢ Duelo de 1 vs 1\n';
            }

            let embed_1 = new Discord.EmbedBuilder()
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
                '!dh.ping          ➢ Te doy mi ping\n' +
                '!dh.bot           ➢ Mi información\n' +
                '/logs          ➢ Activa el Registro de Auditoria\n' +
                '```\n' +
                `Obtendreis doble de experiencia si jugais en el servidor soporte. ||  Invitacion: **[Click Aquí](https://discord.gg/JxaW7wn)**`)
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0x9262FF)
              .setFooter({ text: "Sección de comandos: Información || Pág 1/4" });


            let embed_2 = new Discord.EmbedBuilder()
              .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
              .setDescription(`__**PRESTIGIO 1**__\n` +
                "```\n" +
                '!dh.explorar      ➢ Haz una exploracion\n' +
                '!dh.asalto        ➢ Haz un asalto\n' +
                '!dh.supervivencia ➢ Sobrevive a oleadas\n' +
                '!dh.incursion     ➢ Haz una incursión\n' +
                '!dh.royale        ➢ Lucha en un Battle Royale\n' +
                '!dh.batalla       ➢ Lucha contra otro usuario\n' +
                "```")
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xB45F04)
              .setFooter({ text: "Sección de misiones: Prestigio 1 || Pág 2/4" });


            let embed_3 = new Discord.EmbedBuilder()
              .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
              .setDescription(`__**PRESTIGIO 2**__\n` +
                "```\n" +
                `${frase_3}\n` +
                "```")
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xBDBDBD)
              .setFooter({ text: "Sección de misiones: Prestigio 2 || Pág 3/4" });

            await interaction.deferUpdate()
            const atras = new Discord.ButtonBuilder()
              .setCustomId('a_atras')
              .setLabel("⏪")
              .setDisabled(filas.pagina_ayuda === 2)
              .setStyle(ButtonStyle.Primary);

            const alante = new Discord.ButtonBuilder()
              .setCustomId('a_alante')
              .setLabel("⏩")
              .setDisabled(filas.pagina_ayuda === 5)
              .setStyle(ButtonStyle.Success);

            const navegacion = new Discord.ActionRowBuilder()
              .addComponents(atras, alante);
            if (filas.pagina_ayuda === 2) {
              let cambio = interaction.message.edit({ embeds: [embed_1], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_ayuda = 1 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #2 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_ayuda === 3) {
              let cambio = interaction.message.edit({ embeds: [embed_2], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_ayuda = 2 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #3 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_ayuda === 4) {
              let cambio = interaction.message.edit({ embeds: [embed_3], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_ayuda = 3 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #4 viendo estado del usuario`)
                });
              })
            }
          }
        });


      }

      if (interaction.customId === "a_alante") {

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${user.id}'`, async (err, filas) => {
          if (filas.mensaje_ayuda !== mensaje) {
            return interaction.reply({content: "No es tu menu", ephemeral: true});
          }
          if (!filas){
            return interaction.deferUpdate()
          }
          if ((filas.pagina_ayuda + 1) > 4) return;
          if (filas.mensaje_ayuda === mensaje) {
            let frase_3;
            let frase_4;
            if (filas.prestigio < 3) {
              frase_4 = "?????????????????????????????????";
            }
            else {
              frase_4 = '!dh.fantasma  ➢ Derrota a un espectro poderoso\n' +
                '!dh.conquista ➢ Entra en guerra con un servidor\n';
            }
            if (filas.prestigio < 2) {
              frase_3 = "?????????????????????????????????";
            }
            else {
              frase_3 = '!dh.baluarte       ➢ Derrota a un Dios\n' +
                '!dh.ascension      ➢ Lucha con todos los Dioses\n' +
                '!dh.desafio        ➢ Reto de agilidad\n' +
                '!dh.destino        ➢ Enfréntate a tu destino\n' +
                '!dh.duelo          ➢ Duelo de 1 vs 1\n';
            }

            let embed_2 = new Discord.EmbedBuilder()
              .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
              .setDescription(`__**PRESTIGIO 1**__\n` +
                "```\n" +
                '!dh.explorar      ➢ Haz una exploracion\n' +
                '!dh.asalto        ➢ Haz un asalto\n' +
                '!dh.supervivencia ➢ Sobrevive a oleadas\n' +
                '!dh.incursion     ➢ Haz una incursión\n' +
                '!dh.royale        ➢ Lucha en un Battle Royale\n' +
                '!dh.batalla       ➢ Lucha contra otro usuario\n' +
                "```")
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xB45F04)
              .setFooter({ text: "Sección de misiones: Prestigio 1 || Pág 2/4" });

            let embed_3 = new Discord.EmbedBuilder()
              .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
              .setDescription(`__**PRESTIGIO 2**__\n` +
                "```\n" +
                `${frase_3}\n` +
                "```")
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xBDBDBD)
              .setFooter({ text: "Sección de misiones: Prestigio 2 || Pág 3/4" });

            let embed_4 = new Discord.EmbedBuilder()
              .setTitle(`:ringed_planet: EL UNIVERSO DE DISCORD HUNTER`)
              .setDescription(`__**PRESTIGIO 3**__\n` +
                "```\n" +
                `${frase_4}\n` +
                "```")
              .setThumbnail(`https://cdn.discordapp.com/attachments/523268901719769088/684702708304969744/logo_bueno_bueno_dh.png`)
              .setColor(0xF6DC44)
              .setFooter({ text: "Sección de misiones: Prestigio 3 || Pág 4/4" });

            interaction.deferUpdate()
            const atras = new Discord.ButtonBuilder()
              .setCustomId('a_atras')
              .setLabel("⏪")
              .setDisabled(false)
              .setStyle(ButtonStyle.Primary);

            const alante = new Discord.ButtonBuilder()
              .setCustomId('a_alante')
              .setLabel("⏩")
              .setDisabled(filas.pagina_ayuda === 3)
              .setStyle(ButtonStyle.Success);

            const navegacion = new Discord.ActionRowBuilder()
              .addComponents(atras, alante);
            if (filas.pagina_ayuda === 1) {
              let cambio = interaction.message.edit({ embeds: [embed_2], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_ayuda = 2 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #2 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_ayuda === 2) {
              let cambio = interaction.message.edit({ embeds: [embed_3], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_ayuda = 3 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #3 viendo estado del usuario`)
                });
              })
            }
            if (filas.pagina_ayuda === 3) {
              let cambio = interaction.message.edit({ embeds: [embed_4], components: [navegacion] }).then(m => {
                db_discordhunter.run(`UPDATE usuarios SET pagina_ayuda = 4 WHERE id = '${user.id}'`, async function (err) {
                  if (err) return console.log(err.message + ` ${message.content} ERROR #4 viendo estado del usuario`)
                });
              })
            }
          }
        });

      }

    }
  }
};