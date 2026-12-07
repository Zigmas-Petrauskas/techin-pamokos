// Vartotojo teisių tikrinimas pagal rolę
export function authorizationMiddleware(...roles) {
  return (req, res, next) => {
    // Patikriname, ar vartotojas prisijungęs
    if (!req.user) {
      const error = new Error("Vartotojas neprisijungęs.");
      error.status = 401;
      return next(error);
    }

    // Patikriname, ar vartotojas turi reikiamą rolę
    if (!roles.includes(req.user.role)) {
      const error = new Error("Neturite teisės atlikti šio veiksmo");
      error.status = 403;
      return next(error);
    }

    next();
  };
}
