import { glob } from "glob";

async function loadFiles(dirName) {
    const cwd = process.cwd().replace(/\\/g, "/");
    const Files = await glob(`${cwd}/${dirName}/**/*.{js,ts}`);
    // ESM requires valid file URLs for absolute imports on Windows, but works with absolute paths on Linux.
    // Adding file:// protocol ensures cross-platform compatibility.
    return Files.map(file => `file://${file}`);
}

export { loadFiles };