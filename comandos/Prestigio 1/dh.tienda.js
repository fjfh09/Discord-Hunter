const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.tienda",
    alias: ["dh.tienda"],

    execute(client, message, args){

        let embed = new Discord.EmbedBuilder()
    .setTitle(`**:crystal_ball: La tienda de la hechicera :moneybag:**`)
    .setDescription("Pociones de sanacion, conjuros de poder... todo lo que necesita un gran guerrero\n"+'```\n'+
    '!dh.diario ➢ Reclama tus 500 coins diarias (Gratis)\n'+
    '!dh.boost  ➢ Obten extra de vida (1 vida = 1.000 coins)\n'+
    '!dh.sanar  ➢ Recupera toda tu vida\n'+
                                             '                           (Prestigio 1 ~ 500 coins)\n'+
                                             '                           (Prestigio 2 ~ 3000 coins)\n'+
                                             '                           (Prestigio 3 ~ 10000 coins)\n'+
    '```\n'+
    '```\n'+
    '!dh.armadura ➢ Obten una armadura\n\n'+
             'madera   - 100 de escudo (100 coins) [Prestigio 1]\n'+
             'acero    - 500 de escudo (1.000 coins) [Prestigio 1]\n'+
             'bronce   - 1.000 de escudo (5.000 coins) [Prestigio 1]\n'+
             'plata    - 6.000 de escudo (20.000 coins) [Prestigio 2]\n'+
             'oro      - 20.000 de escudo (100.000 coins) [Prestigio 2]\n'+
             'platino  - 50.000 de escudo (1.000.000 coins) [Prestigio 2]\n'+
             'diamante - 100.000 de escudo (20.000.000 coins) [Prestigio 3]\n'+
             'divina   - 500.000 de escudo (50.000.000 coins) [Prestigio 3]\n'+
    '```')
    .setColor(0x9262FF)
  return message.channel.send({embeds: [embed]})
        
    }
}