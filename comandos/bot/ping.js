const Discord = require("discord.js");

module.exports = {
    name: "ping",
    alias: ["ping"],

    execute(client, message, args){

      const embed = new Discord.EmbedBuilder()
           .setTitle("Discord Hunter")
           .setDescription(`Mi ping es de **${client.ws.ping}ms** 🏓`)
           .setColor(0x0A69CF)
           .setFooter({text: 'Creado por fjfh'})
           .setTimestamp()
           message.channel.send({ embeds: [embed]})
    }
}