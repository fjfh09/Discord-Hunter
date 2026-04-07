import Discord from 'discord.js';
import sqlite3 from 'sqlite3';
import state from '../../state.js';

sqlite3.verbose();
const db_discordhunter = new sqlite3.Database("./memoria/db_discordhunter.sqlite");

export default {
    name: "clientReady",
    once: true,
    async execute(client) {

        state.royale_participantes = {};
        state.ronda_incursion = {};
        state.identificador_incursion = {};
        state.ronda_duelos = {};
        state.identificador_batalla_5 = {};
        state.ronda_inc_heroico = {};
        state.estado_supervivencia = {};
        state.ronda_supervivencia = {};
        state.miembro_supervivencia = {};
        state.ronda_ascension = {};
        state.estado_royale = {};
        state.estado_server_royale = {};
        state.recarga_desafio = {};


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