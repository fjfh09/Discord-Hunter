const { WebhookClient, EmbedBuilder } = require('discord.js');
const sqlite3 = require('sqlite3').verbose();
const db_extra = new sqlite3.Database("./memoria/db_extra.sqlite");

module.exports = {
    name: 'messageDelete',
    async execute(client, message) {
        if (!message || !message.author) return;
        if (message.author.bot) return;

        const serverId = message.guild.id;
        const channelId = message.channel.id;
        const messageId = message.id;

        db_extra.get(`SELECT * FROM logs WHERE id_server = '${serverId}'`, async (err, filas) => {
            if (err) {
                console.error(err.message);
                return;
            }

            if (!filas) return;

            const embed = new EmbedBuilder()
                .setColor(0xff0000)
                .setAuthor({ name: `${message.author.username}`, iconURL: message.author.displayAvatarURL() })
                .setTitle(`Mensaje eliminado en #${message.channel.name}`)
                .setThumbnail(message.guild.iconURL({ dynamic: true }))
                .setDescription(`**Contenido:** ${message.content}\n\nId del mensaje: ${messageId}`)
                .setTimestamp()
                .setFooter({ text: `ID: ${message.author.id}` });

            const webhook = new WebhookClient({ id: filas.id_webhook, token: filas.token_webhook });
            await webhook.send({ embeds: [embed] });
        });
    },
};
