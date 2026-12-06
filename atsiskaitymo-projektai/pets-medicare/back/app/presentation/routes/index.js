import authenticationRoutes from "./authenticationRoutes.js";

export function configureRoutes(app) {
  // Pagrindinis serverio maršrutas
  app.get("/", (req, res) => {
    return res.success("Pets Medicare serveris veikia.");
  });

  // Autentifikacijos API maršrutai
  app.use("/api/v1/auth", authenticationRoutes);
}
