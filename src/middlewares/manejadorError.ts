import { NextFunction, Request, Response } from 'express';
import { ERROR_INTERNO } from '../config/mensajes';
import { log } from '../utils/logger';

export const manejadorError = (err: Error, req: Request, res: Response, next: NextFunction) => {
  const { title } = res.locals;
  const { statusCode } = res;
  const { method, path } = req;

  if (statusCode === 500 || statusCode === 501) {
    log(true, `${title || 'Desconocido'} - ${path} - ${method}`, err?.toString() || '');
    process.env.NODE_ENV === 'development' && logger.debug(err);
  }

  res.status(statusCode).send({ ok: false, mensaje: ERROR_INTERNO });
  next();
};
