const cron = require('node-cron');
///////Constanstes de Discord///////
const Discord = require("discord.js");
const { Client, ActivityType, GatewayIntentBits, Partials, Collection, Events } = require("discord.js")
const { ButtonStyle, ChannelType } = require('discord.js');
const { Guilds, GuildMembers, GuildMessages, MessageContent, GuildMessageReactions } = GatewayIntentBits;
const { User, Message, GuildMember, ThreadMember, Channel, Reaction } = Partials;
const client = new Client({
    intents: [Guilds, GuildMessages, MessageContent, GuildMessageReactions],
    partials: [User, Message, GuildMember, ThreadMember, Channel, Reaction], 
});

const { loadEvents } = require("./Handlers/eventHandler");
const axios = require("axios");

///////Secretos///////
let { prefix, token, tokenb } = require("./Id,typ.json")
client.events = new Collection;

try {
loadEvents(client);
} catch(err){
  throw err
}
///////Fechas///////


client.on("ready", async() => {

///////////////////////////////////////////////////////////////

    console.log("Estamos Activos Papi Hunter")

/////////////////////////ESTADO///////////////////////////////

    const time = (1000*10) //10 segundos

  setInterval(()=> {
    function randomStatus() {

        let status = [
            [{
                name: 'Discord Hunter', 
                type: ActivityType.Playing
            }],
            [{
                name: 'Creado por fjfh', 
                type: ActivityType.Playing
            }],
            [{
                name: '!dh.ayuda', 
                type: ActivityType.Playing
            }],
            [{
                name: 'El Himno de España', 
                type: ActivityType.Listening
            }]
        ]

      let rstatus = status[Math.floor(Math.random() * status.length)];
      client.user.setPresence({ activities: rstatus, status: 'online'});
    }
    randomStatus();
  }, time)


})


//////////////////////////////////////////////////////////////////////////////////////////

const fs = require("fs");
let { readdirSync } = require("fs")

client.commands = new Discord.Collection();

fs.readdirSync("./comandos/").forEach((dir) => {
    const commandsFiles = fs.readdirSync(`./comandos/${dir}`).filter(file => file.endsWith(".js"))
    
    for (const file of commandsFiles){
        const command = require(`./comandos/${dir}/${file}`)
        client.commands.set(command.name, command)
    }
    
});
//////////////////////////////////////////////////////////
client.slashcommands = new Collection();
fs.readdirSync("./slashs/").forEach((dir) => {
const slashcommandsFiles = fs.readdirSync(`./slashs/${dir}`).filter(file => file.endsWith(".js"))

for (const file of slashcommandsFiles){
    const slash = require(`./slashs/${dir}/${file}`)
    client.slashcommands.set(slash.data.name, slash)
}

});

client.on("interactionCreate", async(int) => {
    if(!int.isCommand()) return;

    const slashcmds = client.slashcommands.get(int.commandName)

    if(!slashcmds) return;
    try{
        await slashcmds.run(client, int)
    } catch(e) {
        console.error(e)
    }
})
client.on("messageCreate", (message) => {

    if(message.author.bot) return;

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/g)

    const command = args.shift().toLowerCase();

    let cmd = client.commands.find((c) => c.name === command || c.alias && c.alias.includes(command))

    if(cmd){
        cmd.execute(client, message, args)
    }
})

client.login(token)