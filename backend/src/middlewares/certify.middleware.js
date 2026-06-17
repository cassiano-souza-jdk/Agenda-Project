import jwt from 'jsonwebtoken';
import { AppError } from '../errors/AppError.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secret-key-super-safe';

export function autenticar(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token não fornecido', 401);
  }

  const [, token] = authHeader.split(' ');

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = { id: decoded.id };
    return next();
  } catch (error) {
    throw new AppError('Token inválido', 401);
  }
}
