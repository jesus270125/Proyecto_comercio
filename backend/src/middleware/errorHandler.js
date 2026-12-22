// src/middleware/errorHandler.js
// Manejador centralizado de errores

/**
 * Middleware de error 404
 */
function notFound(req, res, next) {
  res.status(404).json({ error: 'Ruta no encontrada.' });
}

/**
 * Manejador global de errores
 * Nunca devuelve stack trace en producción
 */
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la solicitud no es válido.' });
  }
  // Error de validación Prisma — registro duplicado
  if (err.code === 'P2002') {
    return res.status(409).json({ error: 'Ya existe un registro con ese valor único.' });
  }
  // Error de registro no encontrado en Prisma
  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Registro no encontrado.' });
  }

  const candidate = err.status || err.statusCode;
  const status = Number.isInteger(candidate) && candidate >= 400 && candidate <= 599 ? candidate : 500;
  const message =
    process.env.NODE_ENV === 'production' && status === 500
      ? 'Error interno del servidor.'
      : err.message || 'Error interno del servidor.';

  if (status === 500) {
    console.error('[ERROR]', process.env.NODE_ENV === 'production' ? { name: err.name, code: err.code } : err);
  }

  res.status(status).json({ error: message });
}

module.exports = { notFound, errorHandler };
