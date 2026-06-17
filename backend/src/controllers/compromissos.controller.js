import * as compromissosService from '../services/compromissos.service.js';

export async function listar(req, res, next) {
  try {
    const dados = await compromissosService.listarTodos(req.user.id, req.query);
    res.status(200).json(dados);
  } catch (error) { next(error); }
}

export async function buscarPorId(req, res, next) {
  try {
    const item = await compromissosService.buscarPorId(req.user.id, req.params.id);
    res.status(200).json(item);
  } catch (error) { next(error); }
}

export async function criar(req, res, next) {
  try {
    const novo = await compromissosService.criar(req.user.id, req.body);
    res.status(201).json(novo);
  } catch (error) { next(error); }
}

export async function atualizar(req, res, next) {
  try {
    const at = await compromissosService.atualizar(req.user.id, req.params.id, req.body);
    res.status(200).json(at);
  } catch (error) { next(error); }
}

export async function atualizarStatus(req, res, next) {
  try {
    const at = await compromissosService.atualizarStatus(
      req.user.id, req.params.id, req.body.status);
    res.status(200).json(at);
  } catch (error) { next(error); }
}

export async function remover(req, res, next) {
  try {
    const r = await compromissosService.remover(req.user.id, req.params.id);
    res.status(200).json(r);
  } catch (error) { next(error); }
}
