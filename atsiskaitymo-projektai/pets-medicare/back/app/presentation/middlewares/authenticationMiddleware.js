import jwt from "jsonwebtoken";
import { findUserById } from "../../infrastructure/database/repositories/usersRepository.js";

// Prisijungusio vartotojo autentifikacija
export async function authenticationMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    const error = new Error("Vartotojas neprisijungęs.");
    error.status = 401;
    throw error;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["HS256"],
  });

  if (!Number.isInteger(decoded.id) || decoded.id <= 0) {
    const error = new Error("Prisijungimo sesija negalioja.");
    error.status = 401;
    throw error;
  }

  // Surandame vartotoją duomenų bazėje
  const user = await findUserById(decoded.id);

  if (!user) {
    const error = new Error("Priasijungimo sesija negalioja.");
    error.satus = 401;
    throw error;
  }

  // Pridedame vartotojo duomenis prie HTTP užklausos
  req.user = user;

  next();
}
