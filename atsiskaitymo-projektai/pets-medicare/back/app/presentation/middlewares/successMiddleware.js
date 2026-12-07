export function successMiddleware(req, res, next) {
  // pridedamas papildomas metodas prie express atsakymo objeto
  res.success = (message, data = null, status = 200) => {
    return res.status(status).json({ success: true, message, data });
  };

  // perduodama užklausa kitai funkcijai
  next();
}
