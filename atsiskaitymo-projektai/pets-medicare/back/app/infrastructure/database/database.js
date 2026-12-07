import dotenv from "dotenv";
import { Pool, types } from "pg";
import { fileURLToPath } from "node:url";

// Aplinkos kintamųjų kelias
const envPath = fileURLToPath(
  // fileURLToPath() – URL adresą konvertuojame į sistemos failo kelią
  new URL("../../../.env.development", import.meta.url), // import.meta.url – dabartinio database.js failo adresas
);

// Užkraunamo aplinkos kintamieji
dotenv.config({ path: envPath, quiet: true });

// PostgreSQL DATE reikšmes grąžiname kaip tekstą, kad datos nebūtų konvertuojamos pagal laiko juostą
types.setTypeParser(1082, (value) => value);

// DB aplinkos kintamieji
const requireVariables = [
  "DB_HOST",
  "DB_PORT",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
];

// Patiktinam, ar yra visi privalomi kintamieji
for (const variable of requireVariables) {
  if (!process.env[variable]) {
    throw new Error(`Nenustatytas aplinkos kintamasis: ${variable}`);
  }
}

const port = Number(process.env.DB_PORT); // Konvertuojame portą į skaičių

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Neteisingas DB portas.");
}

// Sukuriams PotgreSQL Pool
export const pool = new Pool({
  host: process.env.DB_HOST,
  port,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 10,
  idleTimeoutMillis: 30000, // Nenaudojamas prisijungimas uždaromas po 30 sekundžių
  connectionTimeoutMillis: 5000, // Prisijungimo laukiama iki 5 sekundžių
});

// Apdorojamos netik4tos klaidos
pool.on("error", (error) => {
  console.error("Netikėta DB klaida:", error.message);
});
