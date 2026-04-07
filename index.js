import cron from 'node-cron';
import Discord from "discord.js";
import { Client, ActivityType, GatewayIntentBits, Partials, Collection, Events, ButtonStyle, ChannelType } from "discord.js";
const { Guilds, GuildMembers, GuildMessages, MessageContent, GuildMessageReactions } = GatewayIntentBits;
const { User, Message, GuildMember, ThreadMember, Channel, Reaction } = Partials;

import { loadEvents } from "./Handlers/eventHandler.js";
import axios from "axios";
import { prefix, token } from "./config.js";

const client = new Client({
    intents: [Guilds, GuildMessages, MessageContent, GuildMessageReactions],
    partials: [User, Message, GuildMember, ThreadMember, Channel, Reaction], 
});

client.events = new Collection();
client.commands = new Collection();
client.slashcommands = new Collection();

import { loadPrefixCommands } from "./src/handlers/prefixHandler.js";
import fs from "fs";

client.on("clientReady", async() => {
    console.log("Estamos Activos Papi Hunter")

    const time = (1000*10) //10 segundos

    setInterval(()=> {
        function randomStatus() {
            let status = [
                [{ name: 'Discord Hunter', type: ActivityType.Playing }],
                [{ name: 'Creado por fjfh', type: ActivityType.Playing }],
                [{ name: '!dh.ayuda', type: ActivityType.Playing }],
                [{ name: 'El Himno de España', type: ActivityType.Listening }]
            ];
            let rstatus = status[Math.floor(Math.random() * status.length)];
            client.user.setPresence({ activities: rstatus, status: 'online'});
        }
        randomStatus();
    }, time)
});

const start = async () => {
    try {
        await loadEvents(client);
        await loadPrefixCommands(client);

        const dirs = fs.readdirSync("./slashs/");
        for (const dir of dirs) {
            const slashcommandsFiles = fs.readdirSync(`./slashs/${dir}`).filter(file => file.endsWith(".js") || file.endsWith(".ts"));

            for (const file of slashcommandsFiles){
                try {
                    const module = await import(`./slashs/${dir}/${file}`);
                    const slash = module.default || module;
                    client.slashcommands.set(slash.data.name, slash);
                } catch(e) {
                    console.error(`❌ Error cargando slash ${file}:`, e);
                }
            }
        }
    } catch(err) {
        console.error(err);
    }

    client.login(token);
};

client.on("interactionCreate", async(int) => {
    if(!int.isCommand()) return;

    const slashcmds = client.slashcommands.get(int.commandName);
    if(!slashcmds) return;
    try {
        await slashcmds.run(client, int);
    } catch(e) {
        console.error(e);
    }
});

start();