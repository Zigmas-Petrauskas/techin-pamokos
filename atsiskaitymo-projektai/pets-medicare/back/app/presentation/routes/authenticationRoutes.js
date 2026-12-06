import { Router } from "express";
import {
  register,
  login,
  logout,
} from "../controllers/authenticationController.js";
import {
  validateRegisterBody,
  validateLoginBody,
} from "../schemas/authentication.js";
import { validationMiddleware } from "../middlewares/validationMiddleware.js";

const router = Router();

router.post("/register", validationMiddleware(validateRegisterBody), register);

router.post("/login", validationMiddleware(validateLoginBody), login);

router.post("/logout", logout);

export default router;
