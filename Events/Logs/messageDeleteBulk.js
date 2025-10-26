const { WebhookClient, EmbedBuilder } = require('discord.js');
const sqlite3 = require('sqlite3').verbose();
const db_extra = new sqlite3.Database("./memoria/db_extra.sqlite");

module.exports = {
    name: 'messageDeleteBulk',
    async execute(client, messages) {
        if (!messages || messages.size === 0) return;

        const firstMessage = messages.first();
        const serverId = firstMessage.guild.id;
        const channelId = firstMessage.channel.id;

        db_extra.get(`SELECT * FROM logs WHERE id_server = '${serverId}'`, async (err, filas) => {
            if (err) {
                console.error(err.message);
                return;
            }

            if (!filas) return;

            // Crear un embed para resumir los mensajes eliminados
            const embed = new EmbedBuilder()
                .setColor(0xff0000)
                .setTitle(`Mensajes eliminados en masa en #${firstMessage.channel.name}`)
                .setThumbnail(firstMessage.guild.iconURL({ dynamic: true }))
                .setTimestamp()
                .setFooter({ text: `Server ID: ${serverId}` });

            let description = `**${messages.size} mensajes eliminados**\n`;

            messages.forEach(message => {
                if (message.partial || !message.author) return; // Evita mensajes parciales o sin autor
                if (message.author.bot) return;

                description += `\n**Autor:** ${message.author.username}\n**Contenido:** ${message.content}\n**ID del mensaje:** ${message.id}\n`;
            });

            embed.setDescription(description);

            const webhook = new WebhookClient({ id: filas.id_webhook, token: filas.token_webhook });
            await webhook.send({ embeds: [embed] });
        });
    },
};
