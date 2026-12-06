import { pool } from "./database.js";

export async function checkDatabaseConnection() {
  try {
    const result = await pool.query("SELECT current_database() AS database");

    console.log("Prisijungta prie PostgreSQL.");
    console.log(`Duomenų bazė: ${result.rows[0].database}`);
  } catch (error) {
    console.error("nepavyko prisijungti prie DB:", error.message);
    await pool.end();
    process.exit(1);
  }
}
