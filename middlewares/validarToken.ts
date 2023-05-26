import { NextFunction, Request, Response } from 'express';

import { validarJWT } from '../utils/jwt'
import { RequestWithSession } from '../interfaces';

export default function verificarToken(req: RequestWithSession, res: Response, next: NextFunction) {
  try {
    const { method } = req;
    const apiToken = req.get('Authorization');

    if (method === 'OPTIONS') return next();

    if (!apiToken) return res.status(403).send({ auth: false, message: 'No se ha proporcionado un token.' });

    const resultado = validarJWT(apiToken);

    if (!resultado) return res.status(403).send({ auth: false, message: 'Token inválido.' });

    req.sesion = resultado;
    if (resultado) return next();
    
    return res.status(500).send({ auth: false, message: 'Error al validar el token.' });
  } catch (error) {
    return res.status(500).send({ auth: false, message: 'Error al validar el token.', error });
  }
}
