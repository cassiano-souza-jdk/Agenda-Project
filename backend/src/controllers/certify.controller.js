import * as certifyService from '../services/certify.service.js';

export async function registrar(req, res, next) {
  try {
    const user = await certifyService.registrar(req.body);
    res.status(201).json(user);
  } catch (error) { next(error); }
}

export async function login(req, res, next) {
  try {
    const data = await certifyService.login(req.body);
    res.status(200).json(data);
  } catch (error) { next(error); }
}
