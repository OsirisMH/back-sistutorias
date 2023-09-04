import { createLogger, format, transports } from 'winston';
import { es } from 'date-fns/locale';
import { sync } from 'mkdirp';
import chalk from 'chalk';
import dateFnsFormat from 'date-fns/format';

const dateFormat = (date: Date, formatString: string) => dateFnsFormat(date, formatString, { locale: es });

const color: Record<string, chalk.Chalk> = {
  info: chalk.blue,
  warn: chalk.yellow,
  error: chalk.red,
  debug: chalk.yellow,
  verbose: chalk.green,
  silly: chalk.cyan,
  server: chalk.green,
  http: chalk.magenta,
}

const consoleFormat = format.printf(({ level, message, timestamp }) => {
  const mensaje: string[] = [];
  const fecha = dateFormat(new Date(timestamp), 'dd-MM-yyyy HH:mm:ss');
  const levelColor = color[level] || color.info;

  mensaje.push(`[${chalk.gray(fecha)}]`);
  mensaje.push(`[${levelColor(level.toUpperCase())}]`.padEnd(19, ' ') + ':');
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

export const log = (isError: boolean, descripcion: string, objeto?: any) => {
  const fecha = new Date();
  const level = isError ? 'error' : 'info';
  const ruta = `./logs/${dateFormat(fecha, 'MMMM-yyyy')}/${isError ? 'errors' : 'info'}/`;
  const archivo = `${ruta}${dateFormat(fecha, 'dd-MM-yyyy')}.log`;

  sync(ruta);

  const fileLogger = createLogger({
    level,
    format: format.combine(
      format.timestamp(),
      format.json()
    ),
    transports: [
      new transports.File({
        filename: archivo,
        level,
        format: format.combine(
          format.timestamp(),
          fileFormat
        ),
      }),
    ],
  });

  fileLogger.log({level, message: descripcion, objeto});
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

export default consoleLogger;