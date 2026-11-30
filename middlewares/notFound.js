import AppError from "../errors/AppError.js";

export default function notFound(req, res, next) {
  next(
    new AppError(
      "RUTA_NO_ENCONTRADA",
      `No existe la ruta ${req.method} ${req.originalUrl}`,
      404
    )
  );
}