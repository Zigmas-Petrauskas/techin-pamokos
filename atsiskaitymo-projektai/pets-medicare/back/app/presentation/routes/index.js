export function configureRoutes(app) {
  // Pagrindinis serverio maršrutas
  app.get("/", (req, res) => {
    return res.success("Pets Medicare serveris veikia.");
  });
}
