import { prisma } from '../config/prisma.js';
import { AppError } from '../errors/AppError.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { registerSchema, loginSchema } from '../schemas/certify.schema.js';

const JWT_SECRET = process.env.JWT_SECRET || 'secret-key-super-safe';

export async function registrar(dados) {
  const result = registerSchema.safeParse(dados);
  if (!result.success) {
    throw new AppError(result.error.errors[0].message, 400);
  }
  const validData = result.data;

  const userExists = await prisma.user.findUnique({
    where: { email: validData.email }
  });

  if (userExists) {
    throw new AppError('Email já está em uso', 409);
  }

  const salt = await bcrypt.genSalt(10);
  const senhaHash = await bcrypt.hash(validData.senha, salt);

  const newUser = await prisma.user.create({
    data: {
      nome: validData.nome,
      email: validData.email,
      senha: senhaHash
    }
  });

  return {
    id: newUser.id,
    nome: newUser.nome,
    email: newUser.email
  };
}

export async function login(dados) {
  const result = loginSchema.safeParse(dados);
  if (!result.success) {
    throw new AppError(result.error.errors[0].message, 400);
  }
  const validData = result.data;

  const user = await prisma.user.findUnique({
    where: { email: validData.email }
  });

  if (!user) {
    throw new AppError('Credenciais inválidas', 401);
  }

  const senhaValida = await bcrypt.compare(validData.senha, user.senha);

  if (!senhaValida) {
    throw new AppError('Credenciais inválidas', 401);
  }

  const token = jwt.sign({ id: user.id }, JWT_SECRET, {
    expiresIn: '1d'
  });

  return {
    user: {
      id: user.id,
      nome: user.nome,
      email: user.email
    },
    token
  };
}
