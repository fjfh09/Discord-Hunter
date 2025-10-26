const { SlashCommandBuilder } = require("@discordjs/builders")
const Discord = require("discord.js")
const sharp = require('sharp');
const { ButtonStyle } = require('discord.js');
const wait = require('node:timers/promises').setTimeout;

module.exports = {
    data: new SlashCommandBuilder()
    .setName("bot")
    .setDescription("Mi información"),

    async run(client, int){
        await int.deferReply();
        const fetch = await import('node-fetch').then(module => module.default);
        const response = await fetch("https://top.gg/api/widget/1232615647469371454.svg");
        const svgBuffer = await response.arrayBuffer()
        const pngBuffer = await sharp(svgBuffer).png().toBuffer();

        const enlace1 = new Discord.ButtonBuilder()
            .setURL("https://top.gg/bot/1232615647469371454")
            .setLabel("Votame")
            .setStyle(ButtonStyle.Link);

        const enlace2 = new Discord.ButtonBuilder()
            .setURL("https://discord.gg/JxaW7wn")
            .setLabel("Servidor Soporte")
            .setStyle(ButtonStyle.Link);

        const enlace3 = new Discord.ButtonBuilder()
            .setURL("https://discord.com/oauth2/authorize?client_id=1232615647469371454")
            .setLabel("Invitación del Bot")
            .setStyle(ButtonStyle.Link);

        const enlace4 = new Discord.ButtonBuilder()
            .setURL("https://fjfh06.ddns.net/discord_hunter")
            .setLabel("Pagina web del bot")
            .setStyle(ButtonStyle.Link);

        const row = new Discord.ActionRowBuilder()
            .addComponents(enlace1, enlace2, enlace3, enlace4);

            const guild = client.guilds.cache.get("667865814879305750");
        
            const embed = new Discord.EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle("Discord Hunter")
            .setURL('https://top.gg/bot/1232615647469371454')
            .setAuthor({ name: 'Invitación Mystic Galaxy', iconURL: guild.iconURL({ dynamic: true }), url: 'https://discord.gg/JxaW7wn' })
            .setDescription("Vota y haz una reseña positiva al bot para poder conseguir mas jugadores y que el juego sea mas entretenido")
            .setThumbnail(client.user.displayAvatarURL())
            .setTimestamp()
            .setImage("attachment://widget.png")
            .setFooter({ text: 'Creado por fjfh', iconURL: int.user.avatarURL() })

            await wait(1_700);
        await int.editReply({ embeds: [embed], components: [row], files: [{attachment: pngBuffer, name: "widget.png"}]})
    }
}
