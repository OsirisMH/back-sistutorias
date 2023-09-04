import { NextFunction, Request, Response } from 'express';
import { createLogger, format, transports } from 'winston';
import { es } from 'date-fns/locale';
import dateFnsFormat from 'date-fns/format';

import { fileFormat } from '../utils/logger';

const dateFormat = (date: Date, formatString: string) => dateFnsFormat(date, formatString, { locale: es });

export const httpLogger = (req: Request, res: Response, next: NextFunction) => {
  const fecha = new Date();
  const ruta = `./logs/${dateFormat(fecha, 'MMMM-yyyy')}/http/`;
  const archivo = `${ruta}${dateFormat(fecha, 'dd-MM-yyyy')}.log`;

  const fileLogger = createLogger({
    level: 'http',
    format: format.combine(
      format.timestamp(),
      format.json()
    ),
    transports: [
      new transports.File({
        filename: archivo,
        level: 'http',
        format: format.combine(
          format.timestamp(),
          fileFormat
        ),
      }),
    ],
  });

  fileLogger.log({
    level: 'http',
    message: `${req.method} ${req.url}`,
    objeto: {
      ip: req.ip,
      ips: req.ips,
      hostname: req.hostname,
      protocol: req.protocol,
      originalUrl: req.originalUrl,
      path: req.path,
      headers: req.headers,
    },
  });

  next();
};