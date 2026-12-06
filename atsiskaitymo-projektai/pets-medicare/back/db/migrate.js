import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { pool } from "../app/infrastructure/database/database.js";

// nustatomas kelias iki migracijų katalogo
const migrationsPath = fileURLToPath(new URL("./migrations/", import.meta.url));

// Sukuriame migracijų istorijos lentelę, jeigu jos dar nėra
async function createMigrationsTable(client) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      filename VARCHAR(255) NOT NULL UNIQUE,
      executed_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

// Gauname anksčiau įvykdytų migracijų sąrašą
async function getExecutedMigrations(client) {
  const result = await client.query(`
    SELECT filename
    FROM schema_migrations
    ORDER BY filename;
  `);

  // Set leidžia patikrinti, ar migracija jau buvo įvykdyta
  return new Set(result.rows.map((row) => row.filename));
}

// nuskaitomi migracijų kataloge esantys SQL failai
async function getMigrationFiles() {
  const files = await readdir(migrationsPath, { withFileTypes: true });

  // Paliekame tik SQL failus ir surikiuojame pagal pavadinimą
  return files
    .filter((file) => file.isFile() && file.name.endsWith(".sql"))
    .map((file) => file.name)
    .sort();
}

// Įvykdoma viena SQL migracija
async function executeMigration(client, filename, sql) {
  try {
    // pridedama db transakcija
    await client.query("BEGIN");

    // ivykdomas migracijos sql kodas
    await client.query(sql);

    // užregistruojamas sėkmingas migracijos įvykdymas
    await client.query("INSERT INTO schema_migrations (filename) VALUES ($1)", [
      filename,
    ]);

    // Patvitrinami visi pakeitimai
    await client.query("COMMIT");

    console.log(`Migracija sėkmingai įvykdyta: ${filename}`);
  } catch (error) {
    // Įvykus klaidai, atšaukiami transakcijos pakeitimai
    await client.query("ROLLBACK");

    throw new Error(
      `Nepavyko įvykdyti migracijos ${filename}: ${error.message}`,
      { cause: error },
    );
  }
}

// Pagrindinė migracijų vykdimo funkcija
async function migrate() {
  let client;

  try {
    console.log("Pradedamas DB migracijų vykdymas ...");

    //gauname vieną prisijungimą iš potgreSQL Pool
    client = await pool.connect();

    // Užrakiname migracijų vykdymą, kad vienu metu neveiktų du migracijų procesai
    await client.query("SELECT pg_advisory_lock($1)", [202601]);

    // Sukuriame migracijų istorijos lentelę
    await createMigrationsTable(client);

    // gauname įvykdytas migracijas
    const executedMigrations = await getExecutedMigrations(client);

    // gaunam visus sql failus
    const migrationFiles = await getMigrationFiles();

    let executedCount = 0;
    let skippedCount = 0;

    // Vykdome migracijas pagal jų eiliškumą
    for (const filename of migrationFiles) {
      // Praleidžiame jau įvykdytas migracijas
      if (executedMigrations.has(filename)) {
        console.log(`Migracija jau įvykdyta: ${filename}`);
        skippedCount++;
        continue;
      }

      // Sudarome absoliutų migracijos failo kelią
      const filePath = join(migrationsPath, filename);

      // Nuskaitome SQL failo turinį
      const sql = await readFile(filePath, "utf8");

      // Neleidžiame vykdyti tuščių migracijų failų
      if (!sql.trim()) {
        console.log(`Praleistas tuščias failas: ${filename}`);
        skippedCount++;
        continue;
      }

      // Įvykdome migraciją
      await executeMigration(client, filename, sql);

      executedCount++;
    }

    console.log("\nMigracijų vykdymas baigtas.");
    console.log(`Įvykdyta migracijų: ${executedCount}`);
    console.log(`Praleista migracijų: ${skippedCount}`);
  } catch (error) {
    console.error("\nMigracijų vykdymo klaida:", error.message);

    // Nustatome nesėkmingo programos vykdymo kodą
    process.exitCode = 1;
  } finally {
    try {
      if (client) {
        try {
          // Atlaisviname migracijų vykdymo užraktą
          await client.query("SELECT pg_advisory_unlock($1)", [202601]);
        } finally {
          // Grąžiname prisijungimą į Pool
          client.release();
        }
      }
    } finally {
      // Uždarome PostgreSQL prisijungimų telkinį
      await pool.end();
    }
  }
}

// Paleidžiame migracijų vykdymą
await migrate();
