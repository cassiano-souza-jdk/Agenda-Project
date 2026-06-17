import { Router } from 'express';
import {
  listar,
  buscarPorId,
  criar,
  atualizar,
  atualizarStatus,
  remover
} from '../controllers/compromissos.controller.js';
import { autenticar } from '../middlewares/certify.middleware.js';

const router = Router();

router.use(autenticar);

router.get('/', listar);
router.get('/:id', buscarPorId);
router.post('/', criar);
router.put('/:id', atualizar);
router.patch('/:id/status', atualizarStatus);
router.delete('/:id', remover);

export default router;
