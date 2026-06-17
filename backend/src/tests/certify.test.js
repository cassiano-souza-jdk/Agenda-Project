import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { prisma } from '../config/prisma.js';

describe('Certify (Autenticação)', () => {
  const uniqueEmail = `novo-${Date.now()}@teste.com`;
  const existingEmail = `existente-${Date.now()}@teste.com`;

  beforeAll(async () => {
    await request(app)
      .post('/certify/register')
      .send({
        nome: 'Usuário Existente',
        email: existingEmail,
        senha: 'password123'
      });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({
      where: { email: { in: [uniqueEmail, existingEmail] } }
    });
  });

  it('deve registrar um novo usuário com sucesso', async () => {
    const res = await request(app)
      .post('/certify/register')
      .send({
        nome: 'Usuário Novo',
        email: uniqueEmail,
        senha: 'password123'
      });
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toBe(uniqueEmail);
  });

  it('deve rejeitar registro com email já existente', async () => {
    const res = await request(app)
      .post('/certify/register')
      .send({
        nome: 'Outro Usuário',
        email: existingEmail,
        senha: 'password123'
      });
    
    expect(res.status).toBe(409);
    expect(res.body.erro).toBe('Email já está em uso');
  });

  it('deve fazer login e retornar o token', async () => {
    const res = await request(app)
      .post('/certify/login')
      .send({
        email: existingEmail,
        senha: 'password123'
      });
    
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(existingEmail);
  });

  it('deve falhar no login com senha incorreta', async () => {
    const res = await request(app)
      .post('/certify/login')
      .send({
        email: existingEmail,
        senha: 'wrongpassword'
      });
    
    expect(res.status).toBe(401);
    expect(res.body.erro).toBe('Credenciais inválidas');
  });
});
