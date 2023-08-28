/// <reference path="./global.d.ts" />
import consoleLogger from './utils/logger';
global.logger = consoleLogger;
logger.log({ level: 'server', message: 'Inicializando módulos de la aplicación. Aguarde un momento...' });

import dotenv from 'dotenv';
dotenv.config();

import Server from './models/Server';

const server = new Server();
server.init();
