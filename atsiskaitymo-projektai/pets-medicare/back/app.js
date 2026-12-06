import express from "express";
import "./app/infrastructure/database/database.js";
import { configureMiddlewares } from "./app/presentation/middlewares/index.js";
import { configureRoutes } from "./app/presentation/routes/index.js";
import { errorMiddleware } from "./app/presentation/middlewares/errorMiddleware.js";

const app = express();

// Prijungiame tarpines funkcijas
configureMiddlewares(app);

// Prijungiame API maršrutus
configureRoutes(app);

// Apdorojame negzistuojančius API maršrutus
app.use((req, res, next) => {
  const error = new Error("Toks API maršrutas neegzistuoja,");
  error.status = 404;
  next(error);
});

// Prijungiame bendrą klaidų apdorojimą
app.use(errorMiddleware);

export default app;
