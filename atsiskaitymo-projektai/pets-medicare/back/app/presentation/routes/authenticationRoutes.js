import { Router } from "express";
import {
  register,
  login,
  logout,
  getCurrentUser,
} from "../controllers/authenticationController.js";
import {
  validateRegisterBody,
  validateLoginBody,
} from "../schemas/authentication.js";
import { validationMiddleware } from "../middlewares/validationMiddleware.js";
import { authenticationMiddleware } from "../middlewares/authenticationMiddleware.js";

const router = Router();

router.post("/register", validationMiddleware(validateRegisterBody), register);

router.post("/login", validationMiddleware(validateLoginBody), login);

router.post("/logout", logout);

// Prisijungusio vartotojo duomenų gavimas
router.get("/me", authenticationMiddleware, getCurrentUser);

export default router;
