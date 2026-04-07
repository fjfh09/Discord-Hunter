import { prefix } from '../../config.js';

export default {
    name: "messageCreate",
    execute(client, message) {
        if (message.author.bot) return;

        // Support configured prefix OR !dh. explicitly if legacy users type it
        const usedPrefix = message.content.startsWith(prefix) ? prefix : (message.content.startsWith("!dh.") ? "!dh." : null);

        if (!usedPrefix) return;

        const args = message.content.slice(usedPrefix.length).trim().split(/ +/g);
        let commandName = args.shift().toLowerCase();

        if (commandName.length === 0) return;

        // Try to find command by direct name
        let cmd = client.commands.get(commandName);

        // If not found, and the command doesn't start with 'dh.', try appending it
        // (This handles cases where user types !estado but command is named dh.estado)
        if (!cmd && !commandName.startsWith("dh.")) {
            cmd = client.commands.get(`dh.${commandName}`);
        }
        
        // Also handle the reverse: user types !dh.estado (so commandName is dh.estado) 
        // but command might be named 'estado' (unlikely in this codebase, but good for robustness)
        // (Not implementing reverse now as codebase seems to use dh.prefix)

        // Handles aliases implicitly via the loader's map
        
        // Special legacy case: +dh.royale might be typed as !+dh.royale or just +dh.royale?
        // If the user set prefix to "!", and typed "+dh.royale", it's not caught.
        // But the file is named "+dh.royale.js".
        // If users type "+dh.royale", that's a different prefix logic.
        // Let's assume standard prefix usage for now.

        if (cmd) {
            console.log(`[Prefix] Executing: ${cmd.name} for ${message.author.tag}`);
            try {
                cmd.execute(client, message, args);
            } catch (e) {
                console.error(`Error executing ${cmd.name}:`, e);
                message.reply({ content: "❌ Hubo un error al ejecutar este comando." }).catch(() => {});
            }
        }
    }
};
