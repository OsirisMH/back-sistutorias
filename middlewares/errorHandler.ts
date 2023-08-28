import { NextFunction, Request, Response } from 'express';
import { ERROR_INTERNO } from '../config/mensajes';
import { log } from '../utils/logger';

interface InternErrorResponse {
  ok: boolean;
  mensaje: string;
  error?: string;
}

export const errorHandler = (req: Request, res: Response, next: NextFunction) => {
  const errorObj: InternErrorResponse = { ok: false, mensaje: '' };

  const { err, title } = res.locals;
  const { statusCode } = res;
  const { method, path } = req;
  const isError = [500, 501].includes(statusCode);

  log(isError, `${title || 'Desconocido'} - ${path} - ${method}`, err?.toString() || '');
  
  if (process.env.NODE_ENV === 'development') {
    logger.error(err);
    errorObj.mensaje = `Ha ocurrido un error en: ${title || 'Desconocido'} - ${path} - ${method}`;
    errorObj.error = err?.toString() || ERROR_INTERNO;
  } else {
    errorObj.mensaje = ERROR_INTERNO;
  }

  return res.status(500).json(errorObj);
};
