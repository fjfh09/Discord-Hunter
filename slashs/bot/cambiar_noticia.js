import { SlashCommandBuilder } from '@discordjs/builders';
import { PermissionsBitField } from 'discord.js';
import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

export default {
    data: new SlashCommandBuilder()
    .setName("cambiar_noticia")
    .setDescription("secretito")
    .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator)
    .addStringOption(option =>
        option.setName("titulo")
        .setDescription("Pon el titulo")
        .setRequired(true)
    )
    .addStringOption(option =>
        option.setName("descripcion")
        .setDescription("Pon la descripcion")
        .setRequired(true)
    )
    .addStringOption(option =>
        option.setName("footer")
        .setDescription("Pon el footer")
        .setRequired(true)
    ),

    async run(client, int){

        const id = "739203308991807518";

        let fjfh = int.member.id === id;

        if(!fjfh) return int.reply("No eres fjfh asi que no puedes usar este comando").then(m => setTimeout(() => m.delete(), 5000))

        const titulo = int.options.getString("titulo")
        const descripcion = int.options.getString("descripcion")
        const footer = int.options.getString("footer")

        db_discordhunter.run(`UPDATE embed_noticia SET titulo = '${titulo}', descripcion = '${descripcion}', footer = '${footer}' WHERE id = '1'`, function(err) {
            if(err) return console.log(err.message + ` ${message.content} ERROR #3 comprando arco de DH`)
            return int.reply({ embeds: [new Discord.EmbedBuilder().setDescription(`Se ha cambiado la noticia`).setColor(0x9262FF)], ephemeral: true  })
        })

        db_discordhunter.run(`UPDATE server_noticia SET enviado = ':x:'`, function(err) {
            if(err) return console.log(err.message + ` ${message.content} ERROR #2 poniendo que la noticia no esta enviada`)
        })

            
    }
}