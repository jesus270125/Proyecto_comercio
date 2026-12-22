// src/middleware/auth.js
// Middleware de autenticación y autorización JWT

const jwt = require('jsonwebtoken');
const prisma = require('../config/database');

async function resolveUser(header) {
  const token = typeof header === 'string' && /^Bearer (\S+)$/i.exec(header)?.[1];
  if (!token) return null;
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return null;
  }
  if (!Number.isInteger(payload?.id) || payload.id < 1 || payload.id > 2147483647 ||
      !Number.isFinite(payload.exp) || !['ADMIN', 'USER'].includes(payload.role)) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.id },
    select: { id: true, email: true, role: true, activo: true },
  });
  if (!user?.activo || user.role !== payload.role) return null;
  return { id: user.id, email: user.email, role: user.role };
}

/**
 * Verifica el token JWT del header Authorization: Bearer <token>
 * Adjunta el payload decodificado en req.user
 */
async function authenticate(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Token de autenticación requerido.' });
  }

  try {
    req.user = await resolveUser(req.headers.authorization);
    if (!req.user) return res.status(401).json({ error: 'Token inválido o expirado.' });
    next();
  } catch (err) {
    next(err);
  }
}

/**
 * Permite solo a usuarios con rol ADMIN
 * Debe usarse después de authenticate()
 */
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Acceso restringido a administradores.' });
  }
  next();
}

/**
 * Middleware opcional — no bloquea si no hay token,
 * pero si hay token válido adjunta req.user
 */
async function optionalAuth(req, res, next) {
  try {
    req.user = await resolveUser(req.headers.authorization);
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { authenticate, requireAdmin, optionalAuth };
