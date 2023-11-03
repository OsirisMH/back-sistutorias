import { NextFunction, Request, Response } from 'express';
import { ERROR_INTERNO } from '../config/mensajes';
import { log } from '../utils/logger';

interface CustomError extends Error {
  statusCode?: number;
}

export const manejadorError = (err: Error, req: Request, res: Response, next: NextFunction) => {
  let errorHandler: CustomError = err;
  const { method, path } = req;

  // Validar si err es una instancia de Error
  if (!(errorHandler instanceof Error)) {
    // Si no es una instancia de Error, crear un nuevo error con un mensaje genérico
    errorHandler = new Error(ERROR_INTERNO);
  }

  const { name, message, statusCode = 500 } = errorHandler;
  const mensajeError = statusCode >= 500 ? ERROR_INTERNO : message;

  // Agregar log de errores con información adicional
  log({
    isError: true,
    title: `[${method}] - ${path} - ${statusCode}`,
    descripcion: `${name}: ${message}`,
    objeto: { ...errorHandler, clientIP: req.ip, userAgent: req.get('user-agent') },
  });

  // Registrar el error en la consola solo en desarrollo
  if (process.env.NODE_ENV === 'development') {
    logger.error(errorHandler);
  }

  res.status(statusCode).json(mensajeError);
  next();
};
