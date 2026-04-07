import { SlashCommandBuilder } from '@discordjs/builders';
import Discord from 'discord.js';

export default {
    data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Te doy mi ping"),

    async run(client, int){
        const embed = new Discord.EmbedBuilder()
           .setTitle("Discord Hunter")
           .setDescription(`Mi ping es de **${client.ws.ping}ms** 🏓`)
           .setColor(0x0A69CF)
           .setFooter({text: 'Creado por fjfh'})
           .setTimestamp()
        int.reply({ embeds: [embed]})
    }
}