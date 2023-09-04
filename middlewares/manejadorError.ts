import { Request, Response } from 'express';
import { ERROR_INTERNO } from '../config/mensajes';
import { log } from '../utils/logger';

interface ServerErrorResponse {
  ok: boolean;
  mensaje: string;
  error?: string;
}

export const manejadorError = (err: Error, req: Request, res: Response) => {
  const errorObj: ServerErrorResponse = { ok: false, mensaje: '' };

  const { title } = res.locals;
  const { statusCode } = res;
  const { method, path } = req;

  if (statusCode === 500 || statusCode === 501) {
    log(true, `${title || 'Desconocido'} - ${path} - ${method}`, err?.toString() || '');
    logger.error(err);
  }

  res.status(statusCode).send(ERROR_INTERNO);
};
