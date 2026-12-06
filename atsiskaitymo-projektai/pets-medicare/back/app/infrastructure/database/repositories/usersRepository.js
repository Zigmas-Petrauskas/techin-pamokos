import { pool } from "../database.js";

// Vartotojo paieška pagal el. pašto adresą
export async function findUserByEmail(email) {
  const result = await pool.query(
    /* sql */ `
      SELECT
        id,
        first_name,
        last_name,
        email,
        password_hash,
        role
      FROM
        users
      WHERE
        email = $1
    `,
    [email],
  );
  return result.rows[0] || null;
}

// Vartotojo paieška pagal ID
export async function findUserById(id) {
  const result = await pool.query(
    /* sql */ `
      SELECT
        id,
        first_name,
        last_name,
        email,
        role
      FROM
        users
      WHERE
        email = $1
    `,
    [id],
  );
  return result.rows[0] || null;
}

// Naujo vartotojo sukūrimas
export async function createUser(user) {
  const { firstName, lastName, email, passwordHash } = user;

  const result = await pool.query(
    /* sql */ `
      INSERT INTO
        users (first_name, last_name, email, password_hash, role)
      VALUES
        ($1, $2, $3, $4, $5)
      RETURNING
        id,
        first_name,
        last_name,
        email,
        role,
        created_at
    `,
    [firstName, lastName, email, passwordHash, "user"],
  );

  return result.rows[0];
}
