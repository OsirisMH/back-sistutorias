import { createLogger, format, transports, Logger } from 'winston';
import { es } from 'date-fns/locale';
import { sync } from 'mkdirp';
import chalk from 'chalk';
import dateFnsFormat from 'date-fns/format';

interface ServerLogger extends Logger {
  server: (message: string) => void;
};

interface LogOptions {
  isError: boolean;
  title: string;
  descripcion?: string;
  objeto?: any;
};

const dateFormat = (date: Date, formatString: string) => dateFnsFormat(date, formatString, { locale: es });

const color: Record<string, chalk.Chalk> = {
  info:    chalk.hex('#3498db'), // Información general
  warn:    chalk.hex('#f39c12'), // Advertencias
  error:   chalk.hex('#e74c3c'), // Errores críticos
  debug:   chalk.hex('#ffff72'), // Depuración
  verbose: chalk.hex('#95a5a6'), // Información detallada
  silly:   chalk.hex('#34495e'), // Información de menor prioridad
  server:  chalk.hex('#1abc9c'), // Información del servidor
  mail:    chalk.hex('#d31400'), // Información de correo electrónico
}

const consoleFormat = format.printf(({ level, message, timestamp }) => {
  const mensaje: string[] = [];
  const fecha = dateFormat(new Date(timestamp), 'dd-MM-yyyy HH:mm:ss');
  const levelColor = color[level] || color.info;

  mensaje.push(`[${chalk.gray(fecha)}]`);
  mensaje.push(`${`[${levelColor(level.toUpperCase())}]`.padEnd(31, ' ')}:`);
  mensaje.push(chalk.white(`${message}`));
  return mensaje.join(' ');
});

export const fileFormat = format.printf(({ level, message, timestamp, objeto }) => {
  const mensaje: string[] = [];
  const fecha = dateFormat(new Date(timestamp), 'dd-MM-yyyy HH:mm:ss');

  mensaje.push(`[${fecha}]`);
  mensaje.push(`[${level.toUpperCase()}]:`);
  mensaje.push(`${message}`);
  mensaje.push(`${objeto ? JSON.stringify(objeto) : ''}`);
  return mensaje.join(' ');
});

export const log = ({
  isError, title, descripcion, objeto,
}: LogOptions) => {
  const fechaArchivo = new Date();
  const fechaCarpeta = dateFormat(fechaArchivo, 'MMMM-yyyy')
  const level = isError ? 'error' : 'info';
  const ruta = `./logs/${isError ? 'errors' : 'info'}/${fechaCarpeta}/`;
  const archivo = `${ruta}${fechaArchivo}.log`;
  const message = `${title} - ${descripcion ? `${descripcion}` : ''}`;

  sync(ruta);

  const fileLogger = createLogger({
    level,
    format: format.combine(
      format.timestamp(),
      format.json(),
    ),
    transports: [
      new transports.File({
        filename: archivo,
        level,
        format: format.combine(
          format.timestamp(),
          fileFormat,
        ),
      }),
    ],
  });

  fileLogger.log({ level, message, objeto });
};

const consoleLogger = createLogger({
  level: 'silly',
  levels: {
    error: 0,
    warn: 1,
    info: 2,
    server: 3,
    http: 4,
    verbose: 5,
    debug: 6,
    silly: 7,
  },
  format: format.combine(
    format.timestamp(),
    consoleFormat
  ),
  transports: [
    new transports.Console(),
  ]
});

Object.assign(consoleLogger, {
  debug: (...params: any[]) => {
    const fecha = dateFormat(new Date(), 'dd-MM-yyyy HH:mm:ss');
    let mensaje = '';
  
    mensaje += `[${chalk.gray(fecha)}] `;
    mensaje += `[${color.debug('DEBUG')}]`.padEnd(32, ' ');
    mensaje += ':';
  
    console.log(mensaje, ...params);
  },
  server: (message: string) => consoleLogger.log({ level: 'server', message }),
});

export default consoleLogger as ServerLogger;