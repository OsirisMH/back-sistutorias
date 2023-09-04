import { NextFunction, Request, Response } from 'express';

import { validarJWT } from '../utils/jwt'
import { RequestWithSession } from '../interfaces';
import { ERROR_INTERNO } from '../config/mensajes';
import { log } from '../utils/logger';

export function verificarToken(req: RequestWithSession, res: Response, next: NextFunction) {
  try {
    const { method } = req;
    const apiToken = req.get('Authorization');

    if (method === 'OPTIONS') return next();

    if (!apiToken) return res.status(403).send({ ok: false, mensaje: 'No se ha proporcionado un token.' });

    const resultado = validarJWT(apiToken);

    if (!resultado) return res.status(403).send({ ok: false, mensaje: 'Token inválido.' });

    req.sesion = resultado;
    if (resultado) return next();
    
    logger.error('Error al verificar token.');
    return res.status(500).send({ ok: false, mensaje: ERROR_INTERNO });
  } catch (error: any) {
    logger.error(error.toString());
    log(true, 'Error al verificar token.', error.toString());
    return res.status(500).send({ ok: false, mensaje: ERROR_INTERNO });
  }
}
