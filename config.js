import dotenv from 'dotenv';
dotenv.config();

export const token = process.env.TOKEN;
export const prefix = process.env.PREFIX || "!";
export const clientId = process.env.CLIENT_ID;
export const servidor_soporte = "";
export const dh_plus = "2";

if (!token) {
    console.warn("WARNING: TOKEN is not set in .env");
}
