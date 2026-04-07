import Discord, { WebhookClient } from 'discord.js';
import { prefix } from '../../config.js';
import sqlite3 from 'sqlite3';
sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
const db_extra = new sqlite3.Database("./memoria/db_extra.sqlite");
export default {
    name: "guildDelete",
    once: false,
    async execute(client, guild) {

        let serverid = guild.id;

          db_discordhunter.get(`SELECT * FROM server_noticia WHERE idserver = '${serverid}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 borrando server`)
            if(!filas) return
            db_discordhunter.run(`DELETE FROM server_noticia WHERE idserver = '${serverid}'`, function(err) {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 borrando server`)
              return
            })
          })

          db_extra.get(`SELECT * FROM logs WHERE id_server = '${serverid}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 borrando server`)
            if(!filas) return
            const webhook = new WebhookClient({ id: filas.id_webhook, token: filas.token_webhook });
            webhook.delete('Webhook eliminado después de enviar el mensaje')
            db_extra.run(`DELETE FROM logs WHERE id_server = '${serverid}'`, function(err) {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 borrando server`)
              return
            })
          })

    },
};