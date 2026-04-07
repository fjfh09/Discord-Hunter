import { loadFiles } from "../../Functions/fileLoader.js";
import ascii from "ascii-table";

async function loadPrefixCommands(client) {
    const table = new ascii().setHeading("Command", "Status");
    await client.commands.clear();

    const Files = await loadFiles("comandos");

    for (const file of Files) {
        try {
            const module = await import(file);
            const command = module.default || module;
            
            if (command.name) {
                client.commands.set(command.name, command);
                // Also map aliases if present
                if (command.alias && Array.isArray(command.alias)) {
                    command.alias.forEach(a => client.commands.set(a, command));
                }
                table.addRow(command.name, "🟩");
            } else {
                table.addRow(file.split('/').pop(), "🟥 Missing Name");
            }
        } catch (error) {
            console.error(`Error loading command ${file}:`, error);
            table.addRow(file.split('/').pop(), "🟥 Error");
        }
    }

    console.log(table.toString(), "\nComandos de prefijo cargados");
}

export { loadPrefixCommands };
