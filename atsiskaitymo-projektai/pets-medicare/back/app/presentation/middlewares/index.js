import express from "express";
import cors from "cors";
import cookiesParser from "cookie-parser";
import { successMiddleware } from "./successMiddleware.js";

export function configureMiddlewares(app) {
  // Leidžiame FRONT daliai bendrauti su BACK
  app.use(
    cors({
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      credentials: true,
    }),
  );

  // Apdorojame JSON formato duomenis
  app.use(express.json());

  // Nuskaitome HTTP slapukus
  app.use(cookiesParser());

  // Prijungiame sėkmingų atsakymų formavimą
  app.use(successMiddleware);
}
