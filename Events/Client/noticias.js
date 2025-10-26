const Discord = require('discord.js');
let { prefix } = require("../../Id,typ.json");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "messageCreate",
    once: false,
    async execute(client, message) {

        if (message.author.bot) return;
        if (!message.content.startsWith(prefix)) return;

        const args = message.content.slice(prefix.length).trim().split(/ +/g);
        const command = args.shift().toLowerCase();

        let cmd = client.commands.get(command) || client.commands.find(c => c.alias && c.alias.includes(command));

        let serverid = message.guild.id;

        //if (cmd && command !== "bot") {
        if (cmd) {

            db_discordhunter.get(`SELECT * FROM server_noticia WHERE idserver = '${serverid}'`, (err, filas2) => {
                if(!filas2) return
                if(filas2.enviado === ":white_check_mark:") return
            // Espera un breve tiempo para asegurar que el comando se ha ejecutado

            db_discordhunter.get(`SELECT * FROM embed_noticia WHERE id = '1'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 viendo embed_noticia`);
            if(!filas) return;
            let titulo = filas.titulo
            let descripcion = filas.descripcion
            let footer = filas.footer
            setTimeout(() => {
                const embed = new Discord.EmbedBuilder()
                    .setColor(0xffd700)
                    .setAuthor({ name: 'Discord Hunter', iconURL: client.user.displayAvatarURL() })
                    .setTitle(`${titulo}`)
                    .setThumbnail(message.guild.iconURL({ dynamic: true }))
                    .setDescription(`${descripcion}`)
                    .setTimestamp()
                    .setFooter({ text: `${footer}`});

                message.channel.send({ embeds: [embed], content: `<@${message.author.id}>, si consideras que sea una noticia muy importante avisa a los demás jugadores` });
            }, 700); // Medio segundo de retraso para asegurar la ejecución del comando

        })
        db_discordhunter.run(`UPDATE server_noticia SET enviado = ":white_check_mark:" WHERE idserver = '${serverid}'`, function(err) {
            if(err) return console.log(err.message + ` ${message.content} ERROR #2 poniendo que la noticia esta enviada`)
            return
        })
    })
        }


    

    },
};