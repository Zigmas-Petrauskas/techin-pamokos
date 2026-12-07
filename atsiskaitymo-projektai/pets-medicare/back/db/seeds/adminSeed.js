import argon2 from "argon2";
import { pool } from "../../app/infrastructure/database/database.js";

async function seedAdmin() {
  try {
    // Gauname administratoriaus duomenis
    const firstName = process.env.ADMIN_FIRST_NAME?.trim();
    const lasttName = process.env.ADMIN_LAST_NAME?.trim();
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    // Patikriname, ar pateikti visi būtini duomenys
    if (!firstName || !lasttName || !email || !password) {
      throw new Error("Nenurodyti visi admin0 duomenys.");
    }

    // Patikriname, ar administratorius jau egzistuoja
    const existingAdmin = await pool.query(
      "SELECT id FROM users WHERE role = $1",
      ["admin"],
    );

    if (existingAdmin.rowCount > 0) {
      console.log("Administratoriaus paskyra jau egzistuoja.");
      return;
    }

    // Sugeneruojame slapatažodžio hash
    const passwordHash = await argon2.hash(password);

    // Sukuriame administratoriaus paskyrą
    await pool.query(
      `INSERT INTO users (first_name, last_name, email, password_hash, role)
       VALUES ($1, $2, $3, $4, $5)`,
      [firstName, lasttName, email, passwordHash, "admin"],
    );

    console.log("Administratoriaus paskyra sėkmingai sukūrta");
    console.log(`El. paštas: ${email}`);
  } catch (error) {
    console.log("Administratoriaus sukūrimo kalida:", error.message);
    process.exitCode = 1;
  } finally {
    // Uždarome duomenų bazės jungčių telkinį
    await pool.end();
  }
}

await seedAdmin();
