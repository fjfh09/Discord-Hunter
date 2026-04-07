import Discord from 'discord.js';
import { prefix } from '../../config.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
export default {
    name: "guildCreate",
    once: false,
    execute(client, guild) {

        let serverid = guild.id;

        db_discordhunter.get(`SELECT * FROM server_noticia WHERE idserver = '${serverid}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 creando cuenta para server`)
            if(filas) return console.log("El server ya estaba registrado")
            db_discordhunter.run(`INSERT INTO server_noticia(idserver, enviado) VALUES('${serverid}', ':x:')`, function(err) {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 creando cuenta para server`)
              return
            })
          })

    },
};