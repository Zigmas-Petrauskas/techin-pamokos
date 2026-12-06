import { pool } from "../database.js";

const sortColumns = {
  petName: "per_name",
  ownerName: "owber_name",
  visitDate: "visit_date",
};

// VIZITŲ SĄRAŠAS, PAIEŠKA IR RŪŠIAVIMAS

export async function findAllAppointments(user, query) {
  const { search = "", sortBy = "vistDate", sortOrder = "asc" } = query;

  // Nustatome saugius rūšiavimo parametrus
  const sortColumn = Object.hasOwn(sortColumns, sortBy)
    ? sortColumns[sortBy]
    : "visit_date";

  const direction = sortOrder === "desc" ? "DESC" : "ASC";

  // Paruošiame paieškos parametrus
  const params = [`%${search.trim()}%`];

  let sql =
    /* sql */
    `
      SELECT
        *
      FROM
        appointments
      WHERE
        (
          pet_name ILIKE $1
          OR owner_name ILIKE $1
        )
    `;

  // Paprastas vartotojas mato tik savo vizitus
  if (user.role !== "admin") {
    params.push(user.id);
    sql += " AND user_id = $2 ";
  }

  // Pridedame rūšiavimą
  sql += `ORDER BY ${sortColumn} ${direction}, id ASC`;

  const result = await pool.query(sql, params);
  return result.rows;
}

// VIZITO PAIEŠKA PAGAL ID
export async function findAppointmentById(id) {
  const result = await pool.query(
    /* sql */ `
      SELECT
        *
      FROM
        appointments
      WHERE
        id = $1
    `,
    [id],
  );

  return result.rows[0] || null;
}

// NAUJO VIZITO SUKŪRIMAS
export async function createAppointment(userId, data) {
  const { petName, ownerName, visitDate, visitTime, notes } = data;

  const result = await pool.query(
    /* sql */ `
      INSERT INTO
        appointments (
          user_id,
          pet_name,
          owner_name,
          visit_date,
          visit_time,
          notes
        )
      VALUES
        ($1, $2, $3, $4, $5, $6)
      RETURNING
        *
    `,
    [userId, petName, ownerName, visitDate, visitTime, notes],
  );

  return result.rows[0];
}

// VIZITO REDAGAVIMAS
export async function updateAppointment(id, data) {
  const { petName, ownerName, visitDate, visitTime, notes } = data;

  const result = await pool.query(
    /* sql */ `
      UPDATE appointments
      SET
        pet_name = $1,
        owner_name = $2,
        visit_date = $3,
        visit_time = $4,
        notes = $5,
        updated_at = CURRENT_TIMESTAMP
      WHERE
        id = $6
      RETURNING
        *
    `,
    [petName, ownerName, visitDate, visitTime, notes, id],
  );

  return result.rows[0] || null;
}

// VIZITO PAŠALINIMAS
export async function deleteAppointment(id) {
  const result = await pool.query(
    /* sql */ `
      DELETE FROM appointments
      WHERE
        id = $1
      RETURNING
        id
    `,
    [id],
  );

  return result.rows[0] || null;
}

// VIZITO PATVIRTINIMAS
export async function approveAppointment(id) {
  const result = await pool.query(
    /* sql */ `
      UPDATE appointments
      SET
        status = 'approved',
        updated_at = CURRENT_TIMESTAMP
      WHERE
        id = $1
        AND status = 'pending'
      RETURNING
        *
    `,
    [id],
  );

  return result.rows[0] || null;
}

// VIZITO ĮVERTINIMAS
export async function rateAppointment(id, rating) {
  const result = await pool.query(
    /* sql */ `
      UPDATE appointments
      SET
        rating = $1,
        updated_at = CURRENT_TIMESTAMP
      WHERE
        id = $2
      RETURNING
        *
    `,
    [rating, id],
  );

  return result.rows[0] || null;
}
