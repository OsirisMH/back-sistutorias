import { NextFunction, Request, Response } from 'express';

import { validarJWT } from '../utils/jwt'
import { RequestWithSession } from '../interfaces';
import { ERROR_INTERNO } from '../config/mensajes';
import { log } from '../utils/logger';
import createHttpError from 'http-errors';

export function verificarToken(req: RequestWithSession, res: Response, next: NextFunction) {
  try {
    const { method } = req;
    const apiToken = req.get('Authorization');

    if (method === 'OPTIONS') return next();

    if (!apiToken) return next(createHttpError(403, 'Token no proporcionado.'));

    const resultado = validarJWT(apiToken);

    if (!resultado) return next(createHttpError(403, 'Token inválido.'));

    req.sesion = resultado;
    if (resultado) return next();

    next(createHttpError(500, ERROR_INTERNO));
  } catch (error: any) {
    next(createHttpError(500, ERROR_INTERNO))
  }
}
