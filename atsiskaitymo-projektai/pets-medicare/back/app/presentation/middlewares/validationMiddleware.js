export function validationMiddleware(validate, source = "body") {
  return (req, res, next) => {
    const isValid = validate(req[source]); // Tikriname pasirinktus užklausos duomenis

    if (!isValid) {
      const error = new Error(
        validate.errors[0]?.message || "Pateikti neteisingi duomenys.",
      );

      error.status = 400;

      return next(error);
    }

    // Jeigu duomenys teisingi, tęsiame užklausos apdorojimą
    next();
  };
}
