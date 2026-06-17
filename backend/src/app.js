import express from 'express';
import cors from 'cors';
import compromissosRouter from './routes/compromissos.routes.js';
import certifyRouter from './routes/certify.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(
    `${new Date().toISOString()} | ${req.method} ${req.originalUrl}`
  );
  next();
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    mensagem: 'API com Prisma + SQLite funcionando',
    timestamp: new Date().toISOString()
  });
});

app.use('/certify', certifyRouter);
app.use('/api/compromissos', compromissosRouter);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use(errorHandler);

export default app;
