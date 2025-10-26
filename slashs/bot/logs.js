const { SlashCommandBuilder } = require('@discordjs/builders');
const Discord = require("discord.js")
const { PermissionsBitField, ChannelType, WebhookClient, ButtonStyle } = require('discord.js');
const sqlite3 = require('sqlite3').verbose();
const db_extra = new sqlite3.Database("./memoria/db_extra.sqlite");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("logs")
        .setDescription("Creo un canal de logs en tu servidor")
        .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator)
        .addSubcommand(subcommand =>
            subcommand
                .setName('si')
                .setDescription('Activas los logs en tu servidor')
                .addChannelOption(option =>
                    option.setName('canal')
                        .setDescription('Elige el canal de logs')
                        .addChannelTypes(ChannelType.GuildText)
                        .setRequired(true))
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('no')
                .setDescription('Desactivas los logs en tu servidor')),

    async run(client, int) {
        const serverid = int.guild.id;
        const bot = int.guild.members.cache.get(client.user.id);

        if (!bot.permissions.has(PermissionsBitField.Flags.ManageWebhooks)) {
            const enlace3 = new Discord.ButtonBuilder()
                .setURL("https://discord.com/oauth2/authorize?client_id=1232615647469371454")
                .setLabel("Invitación del Bot")
                .setStyle(ButtonStyle.Link);

            const row = new Discord.ActionRowBuilder()
                .addComponents(enlace3);
            const embed = new Discord.EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle("Necesito Permisos")
                .setTimestamp()
                .setFooter({ text: 'Creado por fjfh', iconURL: int.user.avatarURL() })
                .setDescription("Haz click en el boton e invita de nuevo al bot pero con los permisos suficientes para poder hacer el registro de auditoria")
            return int.reply({ embeds: [embed], components: [row] })
        }

        if (int.options.getSubcommand() === 'si') {
            const canal = int.options.getChannel("canal");
            db_extra.get(`SELECT * FROM logs WHERE id_server = ?`, [serverid], async (err, filas) => {
                if (err) {
                    console.error(err.message);
                    return int.reply("Hubo un error al acceder a la base de datos.");
                }

                if (filas) {
                    const webhook = new WebhookClient({ id: filas.id_webhook, token: filas.token_webhook });
                    await webhook.delete('Webhook eliminado después de enviar el mensaje');
                }

                const webhook2 = await canal.createWebhook({
                    name: `Hunter Logs`,
                    avatar: client.user.displayAvatarURL({ dynamic: true }),
                });

                if (filas) {
                    db_extra.run(`UPDATE logs SET id_canal = ?, id_webhook = ?, token_webhook = ? WHERE id_server = ?`, [canal.id, webhook2.id, webhook2.token, serverid], function (err) {
                        if (err) {
                            console.error(err.message);
                            return int.reply("Hubo un error al actualizar la base de datos.");
                        }
                    });
                } else {
                    db_extra.run(`INSERT INTO logs(id_server, id_canal, id_webhook, token_webhook) VALUES(?, ?, ?, ?)`, [serverid, canal.id, webhook2.id, webhook2.token], function (err) {
                        if (err) {
                            console.error(err.message);
                            return int.reply("Hubo un error al insertar en la base de datos.");
                        }
                    });
                }

                await int.reply("Activado el registro de auditoria");
            });

        } else if (int.options.getSubcommand() === 'no') {

            db_extra.get(`SELECT * FROM logs WHERE id_server = ?`, [serverid], async (err, filas) => {
                if (err) {
                    console.error(err.message);
                    return int.reply("Hubo un error al acceder a la base de datos.");
                }

                if (!filas) {
                    return int.reply("No estaba activada las logs en tu server");
                }

                const webhook = new WebhookClient({ id: filas.id_webhook, token: filas.token_webhook });
                await webhook.delete('Webhook eliminado después de enviar el mensaje');

                db_extra.run(`DELETE FROM logs WHERE id_server = ?`, [serverid], function (err) {
                    if (err) {
                        console.error(err.message);
                        return int.reply("Hubo un error al eliminar de la base de datos.");
                    }
                });

                await int.reply("Desactivado el registro de auditoria");
            });

        }
    }
};
