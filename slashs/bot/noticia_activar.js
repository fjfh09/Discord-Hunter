const { SlashCommandBuilder } = require('@discordjs/builders');
const { PermissionsBitField } = require('discord.js');
const Discord = require("discord.js")
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    data: new SlashCommandBuilder()
    .setName("noticia_activar")
    .setDescription("secretito")
    .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator)
    .addStringOption(option =>
        option.setName("eleccion")
        .setDescription("Escoje tu eleccion")
        .setRequired(true)
        .addChoices(
            {
                name: "Si",
                value: "Si",
            },
            {
                name: "No",
                value: "No",
            }
        )
    ),

    async run(client, int){

        const id = "739203308991807518";

        let fjfh = int.member.id === id;

        if(!fjfh) return int.reply("No eres fjfh asi que no puedes usar este comando").then(m => setTimeout(() => m.delete(), 5000))

        let eleccion = int.options.getString("eleccion")

        if(eleccion == "Si"){
            db_discordhunter.run(`UPDATE server_noticia SET enviado = ':x:'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR #2 poniendo que la noticia no esta enviada`)
                return int.reply({ embeds: [new Discord.EmbedBuilder().setDescription(`Noticias activadas para todos los servers`).setColor(0x008000)], ephemeral: true  })
            })
        } else if(eleccion == "No"){
            db_discordhunter.run(`UPDATE server_noticia SET enviado = '::white_check_mark::'`, function(err) {
                if(err) return console.log(err.message + ` ${message.content} ERROR #2 poniendo que la noticia no esta enviada`)
                return int.reply({ embeds: [new Discord.EmbedBuilder().setDescription(`Noticias desactivadas para todos los servers`).setColor(0xFF0000)], ephemeral: true  })
            })
        }
    }
}