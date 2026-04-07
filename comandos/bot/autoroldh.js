import Discord from 'discord.js';
import { ButtonStyle } from 'discord.js';

export default {
    name: "829646",
    alias: [],

    execute(client,message,args){

          message.delete();
        const row = new Discord.ActionRowBuilder()
        .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId("dh")
            .setLabel("🔪")
            .setStyle(ButtonStyle.Danger)
        )
        
            const embed = new Discord.EmbedBuilder()
            .setTitle("Discord Hunter")
            .setDescription("Pulsa este botón 🔪 para poder adentrarte en el mundo Discord Hunter y disfrutar de grandiosas batallas")
            .setColor(0x00ffff)
            .setFooter({ text: 'Creado por fjfh'})

            message.channel.send({ embeds: [embed], components: [row] })
           
    }
}