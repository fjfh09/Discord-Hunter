import { loadFiles } from "../Functions/fileLoader.js";
import ascii from "ascii-table";

async function loadEvents(client) {
    const table = new ascii().setHeading("Event", "Status");

    await client.events.clear();

    const Files = await loadFiles("Events");

    for (const file of Files) {
        try {
            const module = await import(file);
            const event = module.default || module;

            const execute = (...args) => event.execute(client, ...args);
            client.events.set(event.name, execute);

            if(event.rest) {
                if (event.once) client.rest.once(event.name, execute);
                else client.rest.on(event.name, execute);
            } else {
                if (event.once) client.once(event.name, execute);
                else client.on(event.name, execute)
            }

            table.addRow(event.name, "🟩");
        } catch (error) {
            console.error(`Error loading event ${file}:`, error);
            table.addRow(file.split('/').pop(), "🟥 Error");
        }
    }

    console.log(table.toString(), "\nEventos bien cargados");
}

export { loadEvents };