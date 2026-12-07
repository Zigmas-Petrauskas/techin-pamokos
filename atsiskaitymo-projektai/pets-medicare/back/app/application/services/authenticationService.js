import argon2 from "argon2";
import jwt from "jsonwebtoken";
import {
  findUserByEmail,
  createUser,
} from "../../infrastructure/database/repositories/usersRepository.js";

// Naujo vartotojo registracija
export async function registerUser(data) {
  const firstName = data.firstName.trim();
  const lastName = data.lastName.trim();
  const email = data.email.trim().toLowerCase();
  const password = data.password;

  // Patikriname vardą ir pavardę pašalinus tarpus
  if (firstName.length < 2 || lastName.length < 2) {
    const error = new Error("Neteisingai pateiktas vardas arba pavardė.");
    error.satus = 404;
    throw error;
  }

  // Patikriname, ar vartotojas jau egzistuoja
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    const error = new Error("Toks el. paštas jau užregistruotas.");
    error.status = 409;
    throw error;
  }

  const passwordHash = await argon2.hash(password);

  // Sukuriame vartotoją duomenų bazėje
  try {
    return await createUser({
      firstName,
      lastName,
      email,
      passwordHash,
    });
  } catch (error) {
    // Apdorojame pasikartojančio el. pašto klaidą
    if (error.code === "23505") {
      const conflictError = new Error("Toks el. paštas jau užregistruotas.");
      conflictError.satus = 409;
      throw conflictError;
    }

    throw error;
  }
}

// Vartotojo prisijungimas
export async function loginUser(data) {
  const email = data.email.trim().toLowerCase();
  const password = data.password;

  // Surandame vartotoją pagal el. paštą
  const user = await findUserByEmail(email);

  // Patikriname prisijungimo duomenis
  if (!user || !(await argon2.verify(user.password_hash, password))) {
    const error = new Error("Neteisingas el. paštas arba slaptažodis.");
    error.status = 401;
    throw error;
  }

  // Patikriname JWT rakto konfigūraciją
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET === "change_me") {
    throw new Error("Nesukonfigūruotas JWT slaptasis raktas.");
  }

  // Sugeneruojame JWT prieigos žetoną
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: process.env.JWT_EXPIRES_IN || "24h",
    },
  );

  // Grąžiname žetoną ir vartotojo duomenis be slaptažodžio maišos
  return {
    token,
    user: {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role,
    },
  };
}
