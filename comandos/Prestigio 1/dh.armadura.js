const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.armadura",
    alias: ["dh.armadura"],

    execute(client, message, args){

        let estructura = "__Forma de usar el comando:__ `!dh.armadura [opción: 'no' o un tipo de armadura]`\n" + "```js\n" + "[] -> Obligatorio\n" + "() -> Opcional\n" + "{} -> Aclaración\n" + "```";

        let seleccion = args.join(" ")
        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.author.id}'`, (err, filas) => {
          if(err) return console.log(err.message + ` ${message.content} ERROR 0x1 comprando armadura de DH`)
          if(!filas) return message.channel.send(new Discord.EmbedBuilder().setDescription(`:m: **NO TIENES NINGUNA CUENTA CREADA.**\nSi quieres empezar tu aventura, el comando es: **!dh.crear**`).setColor(0x9262FF))
          let pago;
          let tipo;
          if(filas.prestigio<2 && (seleccion==='plata' || seleccion==='Plata' || seleccion==='oro' || seleccion==='Oro' || seleccion==='platino' || seleccion==='Platino')) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:cd: **NECESITAS ASCENDER A PRESTIGIO 2 PARA COMPRAR ESTA ARMADURA**`)] }).then(m => setTimeout(() => m.delete(), 8000))
          if(filas.prestigio<3 && (seleccion==='diamante' || seleccion==='Diamante' || seleccion==='divina' || seleccion==='Divina')) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:dvd: **NECESITAS ASCENDER A PRESTIGIO 3 PARA COMPRAR ESTA ARMADURA**`)] }).then(m => setTimeout(() => m.delete(), 8000))
      
          if(seleccion==='no' || seleccion==='NO' || seleccion==='No') pago = 0, tipo = ":x:";
          else if((seleccion==='madera' || seleccion==='Madera') && filas.coins<100) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='madera' || seleccion==='Madera') && filas.coins>=100) pago = 100, tipo = "Madera";
          else if((seleccion==='acero' || seleccion==='Acero') && filas.coins<1000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='acero' || seleccion==='Acero') && filas.coins>=1000) pago = 1000, tipo = "Acero";
          else if((seleccion==='bronce' || seleccion==='Bronce') && filas.coins<5000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='bronce' || seleccion==='Bronce') && filas.coins>=5000) pago = 5000, tipo = "Bronce";
          else if((seleccion==='plata' || seleccion==='Plata') && filas.coins<20000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='plata' || seleccion==='Plata') && filas.coins>=20000) pago = 20000, tipo = "Plata";
          else if((seleccion==='oro' || seleccion==='Oro') && filas.coins<100000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='oro' || seleccion==='Oro') && filas.coins>=100000) pago = 100000, tipo = "Oro";
          else if((seleccion==='platino' || seleccion==='Platino') && filas.coins<1000000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='platino' || seleccion==='Platino') && filas.coins>=1000000) pago = 1000000, tipo = "Platino";
          else if((seleccion==='diamante' || seleccion==='Diamante') && filas.coins<20000000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='diamante' || seleccion==='Diamante') && filas.coins>=20000000) pago = 20000000, tipo = "Diamante";
          else if((seleccion==='divina' || seleccion==='Divina') && filas.coins<50000000) return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:no_entry_sign: **No tienes suficiente dinero**`).setColor(0x9262FF)]})
          else if((seleccion==='divina' || seleccion==='Divina') && filas.coins>=50000000) pago = 50000000, tipo = "Divina";
          else return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:confused: **No entiendo tu selección**\n\n${estructura}`).setColor(0x9262FF)]})
          db_discordhunter.run(`UPDATE usuarios SET coins = ${filas.coins-pago}, escudo = '${tipo}' WHERE id = '${message.author.id}'`, function(err) {
            if(err) return console.log(err.message + ` ${message.content} ERROR 0x2 comprando armadura de DH`)
            if(tipo===":x:") return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:shield: **${message.author}, te has desprendido de tu armadura**`)]})
            else return message.channel.send({ embeds: [new Discord.EmbedBuilder().setDescription(`:shield: **${message.author}, tu nueva armadura está lista:** ${tipo}`)]})
          })
        })
        
    }
}