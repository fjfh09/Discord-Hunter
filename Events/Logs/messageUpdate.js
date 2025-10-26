const { WebhookClient, EmbedBuilder } = require('discord.js');
const sqlite3 = require('sqlite3').verbose();
const db_extra = new sqlite3.Database("./memoria/db_extra.sqlite");

module.exports = {
    name: 'messageUpdate',
    async execute(client, oldMessage, newMessage) {
        if (!oldMessage || !newMessage || !oldMessage.author || !newMessage.author) return;
        if (oldMessage.author.bot || newMessage.author.bot) return;
        if (oldMessage.content === newMessage.content) return;

        const serverId = oldMessage.guild.id;
        const messageId = oldMessage.id;
        const channelId = oldMessage.channel.id;

        db_extra.get(`SELECT * FROM logs WHERE id_server = '${serverId}'`, async (err, filas) => {
            if (err) {
                console.error(err.message);
                return;
            }

            if (!filas) return;

            const embed = new EmbedBuilder()
                .setColor(0xffd700)
                .setAuthor({ name: `${oldMessage.author.username}`, iconURL: oldMessage.author.displayAvatarURL() })
                .setTitle(`Mensaje editado en #${oldMessage.channel.name}`)
                .setURL(`https://discord.com/channels/${serverId}/${channelId}/${messageId}`)
                .setThumbnail(oldMessage.guild.iconURL({ dynamic: true }))
                .setDescription(`**Antes:** ${oldMessage.content}\n**Después:** ${newMessage.content}`)
                .setTimestamp()
                .setFooter({ text: `ID: ${oldMessage.author.id}` });

            const webhook = new WebhookClient({ id: filas.id_webhook, token: filas.token_webhook });
            await webhook.send({ embeds: [embed] });
        });
    },
};
