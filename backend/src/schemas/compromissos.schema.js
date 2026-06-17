import { z } from 'zod';

export const compromissoSchema = z.object({
  titulo: z.string({ required_error: 'O campo titulo é obrigatório' }).min(1, 'O campo titulo é obrigatório').trim(),
  descricao: z.string().optional().nullable().transform(v => v || null),
  local: z.string().optional().nullable().transform(v => v || null),
  observacoes: z.string().optional().nullable().transform(v => v || null),
  inicio: z.coerce.date({ invalid_type_error: "A data de inicio deve ser uma data válida" }),
  fim: z.coerce.date({ invalid_type_error: "A data de fim deve ser uma data válida" }),
  status: z.string().toUpperCase().pipe(
    z.enum(['AGENDADO', 'CONCLUIDO', 'CANCELADO', 'REAGENDADO'], {
      errorMap: () => ({ message: 'Status inválido' })
    })
  ).optional().default('AGENDADO')
}).refine(data => data.fim > data.inicio, {
  message: "A data de fim não pode ser anterior à data de início",
  path: ["fim"],
});

export const updateStatusSchema = z.object({
  status: z.string().toUpperCase().pipe(
    z.enum(['AGENDADO', 'CONCLUIDO', 'CANCELADO', 'REAGENDADO'], {
      errorMap: () => ({ message: 'Status inválido' })
    })
  )
});

export const listQuerySchema = z.object({
  status: z.enum(['AGENDADO', 'CONCLUIDO', 'CANCELADO', 'REAGENDADO']).optional(),
  data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Valores de data inválidos. Use o formato YYYY-MM-DD').optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).optional().default(10)
});
