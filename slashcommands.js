import fs from "fs";
import Discord from "discord.js";
import { REST, Routes } from "discord.js";
import { clientId, token } from "./config.js";
const commands = [];

async function createSlash() {
    try {
        const dirs = fs.readdirSync("./slashs/");
        for (const dir of dirs) {
            const slashcommandsFiles = fs.readdirSync(`./slashs/${dir}`).filter(file => file.endsWith(".js") || file.endsWith(".ts"));

            for (const file of slashcommandsFiles){
                const module = await import(`./slashs/${dir}/${file}`);
                const slash = module.default || module;
                commands.push(slash.data.toJSON());
            }
        }

        const rest = new REST({ version: "10" }).setToken(token);
        
        await rest.put(
            Routes.applicationCommands(clientId), {
                body: commands
            }
        );
        console.log("Comandos de barra agregados");
    } catch(e) {
        console.error(e);
    }
}

createSlash();