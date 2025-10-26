const { SlashCommandBuilder } = require('@discordjs/builders');
const { PermissionsBitField } = require('discord.js');
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database('./memoria/db_discordhunter.sqlite');
const wait = require('node:timers/promises').setTimeout;

module.exports = {
    data: new SlashCommandBuilder()
        .setName('servidores')
        .setDescription('secretito')
        .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),

    async run(client, int) {
        const id = '739203308991807518';

        let fjfh = int.member.id === id;
        
        if (!fjfh) {
            return int.reply('No eres fjfh asi que no puedes usar este comando')
                .then(m => setTimeout(() => m.delete(), 5000));
        }
        
        const guilds = client.guilds.cache;
        const names = [];
        
        async function fetchGuildOwners() {
            const promises = guilds.map(async guild => {
                try {
                    const owner = await guild.client.users.fetch(guild.ownerId);
                    return {
                        guildId: guild.id,
                        guildName: guild.name,
                        username: owner.username,
                        ownerId: guild.ownerId
                    };
                } catch (error) {
                    console.error(error);
                    return null;
                }
            });
        
            return Promise.all(promises);
        }
        
        async function fetchDatabaseInfo(guildId) {
            return new Promise((resolve, reject) => {
                db_discordhunter.get('SELECT enviado FROM server_noticia WHERE idserver = ?', [guildId], (err, row) => {
                    if (err) {
                        console.log(err.message + ` ERROR #2 al obtener información de server_noticia para el servidor ${guildId}`);
                        return reject(err);
                    }
                    resolve(row ? row.enviado : 'No enviado');
                });
            });
        }
        
        async function generateReport() {
            try {
                const results = await fetchGuildOwners();
                let index = 1;
        
                for (const result of results) {
                    if (result) {
                        const enviado = await fetchDatabaseInfo(result.guildId);
                        names.push(`${index}º ${result.guildName} - ${result.guildId}\n   |- ${result.username} - ${enviado}`);
                        index++;
                    }
                }
        
                int.reply({ content: names.join('\n'), ephemeral: true });
            } catch (error) {
                console.error('Error generando el informe:', error);
                int.reply({ content: 'Hubo un error al generar el informe.', ephemeral: true });
            }
        }
        
        generateReport();
    }
}
