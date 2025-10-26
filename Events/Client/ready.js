module.exports = {
    name: "ready",
    once: true,
    async execute(client) {
        const Discord = require('discord.js');
        const sqlite3 = require('sqlite3').verbose();
        const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");
        let {ronda_ascension, ronda_duelos, ronda_inc_heroico, ronda_incursion, ronda_supervivencia, royale_participantes, recarga_desafio, identificador_batalla_5, identificador_incursion, estado_royale, estado_server_royale, estado_supervivencia, miembro_supervivencia} = require('../../Id,typ.json');

        royale_participantes = {};
        ronda_incursion = {};
        identificador_incursion = {};
        ronda_duelos = {};
        identificador_batalla_5 = {};
        ronda_inc_heroico = {};
        estado_supervivencia = {};
        ronda_supervivencia = {};
        miembro_supervivencia = {};
        ronda_ascension = {};
        estado_royale = {};
        estado_server_royale = {};
        recarga_desafio = {};


        //------------------------------------------------------------------------------------------------------------------

  db_discordhunter.run(`UPDATE usuarios SET estado_supervivencia = 0, estado_incursion = 0, estado_incursion_heroica = 0, estado_ascension = 0, estado_royale = 0, estado_batalla_1 = 0, estado_duelos = 0, estado_batalla_5 = 0, estado_desafios = 0, estado_destino = 0, macro = 0, estado_publicidad = 1, auto_farmear = 0`, function(err) {
    if(err) return console.log(err.message + ` ERROR #1 reseteando estados de Discord Hunter`)
  })
  db_discordhunter.run(`DELETE FROM battleroyale`, function(err) {
    if(err) return console.log(err.message + ` ERROR #2 actualizando sorteos`)
  })
  db_discordhunter.run(`DELETE FROM incursiones`, function(err) {
    if(err) return console.log(err.message + ` ERROR #2 actualizando sorteos`)
  })
  db_discordhunter.run(`DELETE FROM supervivencia`, function(err) {
    if(err) return console.log(err.message + ` ERROR #2 actualizando sorteos`)
  })
  db_discordhunter.run(`DELETE FROM batalla_1`, function(err) {
    if(err) return console.log(err.message + ` ERROR #2 actualizando sorteos`)
  })

//------------------------------------------------------------------------------------------------------------------
    },
};