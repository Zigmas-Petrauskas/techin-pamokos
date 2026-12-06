// Bendras aplikacijos klaidų apdorojimas
export function errorMiddleware(error, req, res, next) {
  // Jeigu atsakymas jau pradėtas siųsti, perduodame klaidą Express klaidų apdorojimui
  if (res.headersSend) {
    return next(error);
  }

  // Nustatome HTTP klaidos statusą
  const status = error.status || 500;

  // Vidines serverio klaidas registruojame terminale
  if (status >= 500) {
    console.error("Serverio klaida:", error.message);
  }

  // Grąžiname standartizuotą klaidos atsakymą
  return res.status(status).json({
    success: false,
    message: status >= 500 ? "Vidinė serverio klaida." : error.message,
    data: null,
  });
}
