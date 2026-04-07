import dotenv from 'dotenv';
dotenv.config();

export const config = {
    token: process.env.DISCORD_TOKEN,
    clientId: process.env.CLIENT_ID,
    supportServerId: process.env.SUPPORT_SERVER_ID,
    dhPlusMultiplier: process.env.DH_PLUS_MULTIPLIER || 2, // Default to 2 if not set
};
