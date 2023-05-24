import { sync } from 'mkdirp';
import winston from 'winston';
import format from 'date-fns/format';

const logging = (isError: boolean, descripcion: string, objeto: any) => {
  const fecha = new Date();
  const level = isError ? 'error' : 'info';
  const ruta = `./logs/${format(fecha, 'MMMM-yyyy')}/${isError ? 'errores' : 'info'}/`;
  const archivo = `${ruta}${format(fecha, 'dd-MM-yyyy')}.log`;

  sync(ruta);

  const logger = winston.createLogger({
    level,
    format: winston.format.json(),
    transports: [
      new winston.transports.File({ filename: archivo, level }),
    ],
  });

  logger.log({
    level,
    message: descripcion,
    objeto,
    fecha: format(fecha, 'dd-MM-yyyy hh:mm:ss'),
  });
};

export default logging;
