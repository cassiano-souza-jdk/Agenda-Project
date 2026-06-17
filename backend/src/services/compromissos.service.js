import { prisma } from '../config/prisma.js';
import { AppError } from '../errors/AppError.js';
import { compromissoSchema, updateStatusSchema, listQuerySchema } from '../schemas/compromissos.schema.js';

async function validarConflitoHorario({ userId, inicio, fim, idIgnorado }) {
  const where = {
    userId,
    status: { not: 'CANCELADO' },
    inicio: { lt: fim },
    fim: { gt: inicio }
  };

  if (idIgnorado) {
    where.NOT = { id: idIgnorado };
  }

  const conflito = await prisma.compromisso.findFirst({ where });

  if (conflito) {
    throw new AppError('Já existe compromisso nesse intervalo de horário', 409);
  }
}

export async function listarTodos(userId, filtros = {}) {
  const result = listQuerySchema.safeParse(filtros);
  if (!result.success) {
    throw new AppError(result.error.errors[0].message, 400);
  }
  const { status, data, page, limit } = result.data;

  const where = { userId };

  if (status) {
    where.status = status;
  }

  if (data) {
    const inicioDia = new Date(`${data}T00:00:00.000Z`);
    const fimDia = new Date(`${data}T23:59:59.999Z`);

    where.inicio = {
      gte: inicioDia,
      lte: fimDia
    };
  }

  const skip = (page - 1) * limit;

  return prisma.compromisso.findMany({
    where,
    orderBy: { inicio: 'asc' },
    skip,
    take: limit
  });
}

export async function buscarPorId(userId, id) {
  const item = await prisma.compromisso.findFirst({
    where: { id, userId }
  });

  if (!item) {
    throw new AppError('Compromisso não encontrado', 404);
  }

  return item;
}

export async function criar(userId, dados) {
  const result = compromissoSchema.safeParse(dados);
  if (!result.success) {
    throw new AppError(result.error.errors[0].message, 400);
  }
  const validData = result.data;

  await validarConflitoHorario({ userId, inicio: validData.inicio, fim: validData.fim });

  return prisma.compromisso.create({
    data: {
      userId,
      ...validData
    }
  });
}

export async function atualizar(userId, id, dados) {
  const atual = await prisma.compromisso.findFirst({ where: { id, userId } });

  if (!atual) {
    throw new AppError('Compromisso não encontrado', 404);
  }

  const payload = {
    titulo: dados.titulo ?? atual.titulo,
    descricao: dados.descricao ?? atual.descricao,
    local: dados.local ?? atual.local,
    observacoes: dados.observacoes ?? atual.observacoes,
    inicio: dados.inicio ?? atual.inicio,
    fim: dados.fim ?? atual.fim,
    status: dados.status ?? atual.status
  };

  const result = compromissoSchema.safeParse(payload);
  if (!result.success) {
    throw new AppError(result.error.errors[0].message, 400);
  }
  const validData = result.data;

  await validarConflitoHorario({
    userId,
    inicio: validData.inicio,
    fim: validData.fim,
    idIgnorado: id
  });

  return prisma.compromisso.update({
    where: { id },
    data: validData
  });
}

export async function atualizarStatus(userId, id, status) {
  const result = updateStatusSchema.safeParse({ status });
  if (!result.success) {
    throw new AppError(result.error.errors[0].message, 400);
  }
  const validStatus = result.data.status;

  const atual = await prisma.compromisso.findFirst({
    where: { id, userId }
  });

  if (!atual) {
    throw new AppError('Compromisso não encontrado', 404);
  }

  return prisma.compromisso.update({
    where: { id },
    data: { status: validStatus }
  });
}

export async function remover(userId, id) {
  const atual = await prisma.compromisso.findFirst({
    where: { id, userId }
  });

  if (!atual) {
    throw new AppError('Compromisso não encontrado', 404);
  }

  await prisma.compromisso.delete({
    where: { id }
  });

  return {
    mensagem: 'Compromisso removido com sucesso',
    item: atual
  };
}
