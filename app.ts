/// <reference path="./global.d.ts" />
import 'dotenv/config';
import logger from './utils/logger';
import 'dotenv/config';

global.logger = logger;

import Servidor from './models/Servidor';

const servidor = new Servidor();
servidor.init();
