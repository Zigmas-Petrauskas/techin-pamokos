import { Router } from "express";
import {
  getAll,
  create,
  update,
  remove,
  approve,
  rate,
} from "../controllers/appointmentsController.js";
import {
  validateAppointmentBody,
  validateAppointmentParams,
  validateAppointmentQuery,
  validateAppointmentRating,
} from "../schemas/index.js";
import { authenticationMiddleware } from "../middlewares/authenticationMiddleware.js";
import { authorizationMiddleware } from "../middlewares/authorizationMiddleware.js";
import { validationMiddleware } from "../middlewares/validationMiddleware.js";

const router = Router();

router.use(authenticationMiddleware);

// Vizitų sąrašas, paieška ir rūšiavimas
router.get(
  "/",
  authorizationMiddleware("admin", "user"),
  validationMiddleware(validateAppointmentQuery, "query"),
  getAll,
);

// Naujo vizito sukūrimas
router.post(
  "/",
  authorizationMiddleware("user"),
  validationMiddleware(validateAppointmentBody),
  create,
);

// Vizito redagavimas
router.put(
  "/:id",
  authorizationMiddleware("admin", "user"),
  validationMiddleware(validateAppointmentParams, "params"),
  validationMiddleware(validateAppointmentBody),
  update,
);

// Vizito pašalinimas
router.delete(
  "/:id",
  authorizationMiddleware("admin", "user"),
  validationMiddleware(validateAppointmentParams, "params"),
  remove,
);

// Vizito patvirtinimas
router.patch(
  "/:id/approve",
  authorizationMiddleware("admin"),
  validationMiddleware(validateAppointmentParams, "params"),
  approve,
);

// Vizito įvertinimas
router.patch(
  "/:id/rating",
  authorizationMiddleware("user"),
  validationMiddleware(validateAppointmentParams, "params"),
  validationMiddleware(validateAppointmentRating),
  rate,
);

export default router;
