/// <reference path='../types/global.d.ts' />
import logger from './utils/logger';
import 'module-alias/register';
import 'dotenv/config';
global.logger = logger;

import Servidor from './models/Servidor';

const servidor = new Servidor();
servidor.init();
