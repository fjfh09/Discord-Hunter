module.exports = {
  apps: [{
    name: "DiscordHunter",
    script: "./index.js",
    interpreter: "./node_modules/.bin/tsx",
    watch: false,
    env: {
      NODE_ENV: "production",
      PATH: process.env.PATH // Ensure path is passed if needed
    }
  }]
};
