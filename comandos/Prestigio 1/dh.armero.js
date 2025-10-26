const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

module.exports = {
    name: "dh.armero",
    alias: ["dh.armero"],

    execute(client, message, args){

        let embed = new Discord.EmbedBuilder()
    .setTitle(`**:hammer_pick: El horno del herrero :dollar:**`)
    .setDescription("Adquiere aqui aquello que vayas a usar contra tus peores enemigos.\n"+'```\n'+
    '!dh.puños    ➢ 40 ~ 50 de daño (Gratis)\n'+
    '!dh.vara     ➢ 60 ~ 70 de daño (10.000 coins)\n'+
    '!dh.arco     ➢ 100 ~ 120 de daño (30.000 coins)\n'+
    '!dh.dagas    ➢ 140 ~ 190 de daño (40.000 coins)\n'+
    '!dh.martillo ➢ 200 ~ 240 de daño (50.000 coins)\n'+
    '!dh.ballesta ➢ 280 ~ 340 de daño (90.000 coins)\n'+
    '!dh.hacha    ➢ 350 ~ 400 de daño (180.000 coins)\n'+
    '!dh.espada   ➢ 420 ~ 480 de daño (300.000 coins)\n'+
    '!dh.sable    ➢ 500 ~ 600 de daño (800.000 coins)\n'+
    '!dh.katana   ➢ 650 ~ 750 de daño (1.500.000 coins)\n'+
    '!dh.magia    ➢ 800 ~ 900 de daño (3.000.000 coins)\n'+
    '!dh.baculo   ➢ 980 ~ 1150 de daño (10.000.000 coins)\n'+
    '!dh.misticos ➢ 1500 ~ 2500 de daño (25.000.000 coins)\n'+
    '!dh.oscuros  ➢ 3000 ~ 4500 de daño (50.000.000 coins)\n'+
    '```')
    .setColor(0x9262FF)
  return message.channel.send({embeds: [embed] })

}
        
    }