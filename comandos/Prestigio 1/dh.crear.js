const Discord = require("discord.js");
const sqlite3 = require('sqlite3').verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

/*function crearTablaUsuarios() {
  db_discordhunter.run(`
      CREATE TABLE IF NOT EXISTS usuarios (
          id TEXT PRIMARY KEY,
          vida INTEGER,
          escudo TEXT,
          coins INTEGER,
          nivel INTEGER,
          xp INTEGER,
          prestigio INTEGER,
          arma INTEGER,
          critico INTEGER,
          defensa INTEGER,
          logro_incursion TEXT,
          logro_incursion_heroica TEXT,
          logro_ascension TEXT,
          logro_desafio TEXT,
          estado_incursion INTEGER,
          estado_incursion_heroica INTEGER,
          estado_ascension INTEGER,
          estado_supervivencia INTEGER,
          estado_royale INTEGER,
          estado_batalla_1 INTEGER,
          estado_duelos INTEGER,
          estado_batalla_5 INTEGER,
          estado_desafios INTEGER,
          estado_destino INTEGER,
          puños TEXT,
          vara TEXT,
          arco TEXT,
          dagas TEXT,
          martillo TEXT,
          ballesta TEXT,
          hacha TEXT,
          espada TEXT,
          sable TEXT,
          katana TEXT,
          magia TEXT,
          baculo TEXT,
          misticos TEXT,
          oscuros TEXT,
          excalibur TEXT,
          lanza TEXT,
          tridente TEXT,
          casco TEXT,
          rayos TEXT,
          guadaña TEXT,
          armazon TEXT,
          prohibidos TEXT,
          hercules TEXT,
          cuartente TEXT,
          cetro TEXT,
          diario TEXT,
          contrato_excalibur INTEGER,
          contrato_lanza INTEGER,
          contrato_tridente INTEGER,
          contrato_casco INTEGER,
          contrato_rayos INTEGER,
          contrato_guadaña INTEGER,
          macro TEXT,
          estado_publicidad INTEGER,
          mensaje_publicidad TEXT,
          canal_estadisticas VARCHAR(255),
          mensaje_estadisticas VARCHAR(255),
          pagina_estadisticas INT,
          canal_ayuda VARCHAR(255),
          mensaje_ayuda VARCHAR(255),
          pagina_ayuda INT,
          auto_farmear INTEGER
      )
  `, function(err) {
      if(err) return console.error('Error al crear la tabla usuarios:', err.message);
      console.log('Tabla usuarios creada correctamente.');
  });
}*/

module.exports = {
    name: "dh.crear",
    alias: ["dh.crear"],

    execute(client, message, args){

        db_discordhunter.get(`SELECT * FROM usuarios WHERE id = '${message.member.id}'`, (err, filas) => {
            if(err) return console.log(err.message + ` ${message.content} ERROR #1 creando cuenta de DH`)
            if(filas) return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:m: **YA TIENES UNA CUENTA CREADA.**\n\nSi quieres empezar de nuevo, el comando es: **!dh.reset**`).setColor(`#9262FF`)] })
            db_discordhunter.run(`INSERT INTO usuarios(id, vida, escudo, coins, nivel, xp, prestigio, arma, critico, defensa, logro_incursion, logro_incursion_heroica, logro_ascension, logro_desafio, estado_incursion, estado_incursion_heroica, estado_ascension, estado_supervivencia, estado_royale, estado_batalla_1, estado_duelos, estado_batalla_5, estado_desafios, puños, vara, arco, dagas, martillo, ballesta, hacha, espada, sable, katana, magia, baculo, misticos, oscuros, excalibur, lanza, tridente, casco, rayos, guadaña, armazon, prohibidos, hercules, cuartente, cetro, diario, contrato_excalibur, contrato_lanza, contrato_tridente, contrato_casco, contrato_rayos, contrato_guadaña, macro, estado_publicidad, mensaje_publicidad, auto_farmear) VALUES('${message.member.id}', 100, ':x:', 1000, 1, 0, 1, 1, 0, 0, ':x:', ':x:', ':x:', ':x:', 0, 0, 0, 0, 0, 0, 0, 0, 0, ':white_check_mark:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', ':x:', '0', 0, 0, 0, 0, 0, 0, 0, 1, '---', 0)`, function(err) {
              if(err) return console.log(err.message + ` ${message.content} ERROR #2 creando cuenta de DH`)
              return message.channel.send({embeds: [new Discord.EmbedBuilder().setDescription(`:hugging: Acabas de adentrarte en el mundo de **DISCORD HUNTER**.\n\nRecuerda ser cuidadoso con lo que haces; hay muchos monstruos salvajes y feroces que no dudarán en atacarte...`).setColor(`#9262FF`)] })
            })
          })
        
    }
}

//crearTablaUsuarios()