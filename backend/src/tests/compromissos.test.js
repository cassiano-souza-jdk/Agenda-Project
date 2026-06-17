import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { prisma } from '../config/prisma.js';

describe('Compromissos CRUD', () => {
  let token = '';
  let compromissoId = '';

  beforeAll(async () => {
    // limpar banco
    await prisma.compromisso.deleteMany();
    await prisma.user.deleteMany({ where: { email: 'agenda@teste.com' } });

    await request(app)
      .post('/certify/register')
      .send({
        nome: 'Agenda Tester',
        email: 'agenda@teste.com',
        senha: 'password123'
      });

    // login
    const res = await request(app)
      .post('/certify/login')
      .send({
        email: 'agenda@teste.com',
        senha: 'password123'
      });
    
    token = res.body.token;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('deve negar acesso sem token', async () => {
    const res = await request(app).get('/api/compromissos');
    expect(res.status).toBe(401);
  });

  it('deve criar um compromisso', async () => {
    const res = await request(app)
      .post('/api/compromissos')
      .set('Authorization', `Bearer ${token}`)
      .send({
        titulo: 'Reunião de teste',
        descricao: 'Descrição do teste',
        inicio: '2026-10-10T10:00:00Z',
        fim: '2026-10-10T11:00:00Z'
      });
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.titulo).toBe('Reunião de teste');
    compromissoId = res.body.id;
  });

  it('deve listar compromissos com paginação', async () => {
    const res = await request(app)
      .get('/api/compromissos?page=1&limit=10')
      .set('Authorization', `Bearer ${token}`);
    
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
    expect(res.body[0].id).toBe(compromissoId);
  });

  it('deve atualizar o status do compromisso', async () => {
    const res = await request(app)
      .patch(`/api/compromissos/${compromissoId}/status`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        status: 'CONCLUIDO'
      });
    
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('CONCLUIDO');
  });

  it('deve remover o compromisso', async () => {
    const res = await request(app)
      .delete(`/api/compromissos/${compromissoId}`)
      .set('Authorization', `Bearer ${token}`);
    
    expect(res.status).toBe(200);
    expect(res.body.mensagem).toBe('Compromisso removido com sucesso');
  });
});
