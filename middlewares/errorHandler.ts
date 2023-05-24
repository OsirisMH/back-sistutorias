import { NextFunction, Request, Response } from 'express';
import logging from '../utils/logs';

export const errorHandler = (req: Request, res: Response, next: NextFunction) => {
  const { err, title } = res.locals;
  const { statusCode } = res;
  const { method, path } = req;
  const isError = [500, 501].includes(statusCode);
  logging(isError, `${title || ''} ${path} - ${method}`, err);
  if (process.env.NODE_ENV === 'development') {
    console.log({
      title, statusCode, method, path, err,
    });
  }
  next();
};
