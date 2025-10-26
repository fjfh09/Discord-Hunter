const { Discord, WebhookClient } = require('discord.js')
let { prefix } = require("../../Id,typ.json");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
const db_extra = new sqlite3.Database("./memoria/db_extra.sqlite");
module.exports = {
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