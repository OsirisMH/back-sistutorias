import { NextFunction, Request, Response } from 'express';

import { validarJWT } from '../utils/jwt'
import { RequestWithSession } from '../interfaces';
import { ERROR_INTERNO } from '../config/mensajes';

export default function verificarToken(req: RequestWithSession, res: Response, next: NextFunction) {
  try {
    const { method } = req;
    const apiToken = req.get('Authorization');

    if (method === 'OPTIONS') return next();

    if (!apiToken) return res.status(403).send({ ok: false, message: 'No se ha proporcionado un token.', error: 'No autorizado.' });

    const resultado = validarJWT(apiToken);

    if (!resultado) return res.status(403).send({ ok: false, message: 'Token inválido.', error: 'No autorizado.' });

    req.sesion = resultado;
    if (resultado) return next();
    
    return res.status(500).send({ ok: false, message: 'Error al validar el token.', error: ERROR_INTERNO });
  } catch (error: any) {
    return res.status(500).send({ ok: false, message: error?.message || '', error: ERROR_INTERNO });
  }
}
