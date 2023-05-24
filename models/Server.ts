import express, { Application } from 'express';
import cors from 'cors';

import userRoutes from '../routes/usuario';

import sequelize from '../database/connection';
import { camposControl } from '../middlewares/camposControl';
import { errorHandler } from '../middlewares/errorHandler';
import { initModels } from './init-models';
import { Environment } from '../interfaces/Enviroments';
import logging from '../utils/logs';

export const db = { ...initModels(sequelize) };

class Server {
  private app: Application;
  private port: string;
  private apiPaths = {
    usuarios: '/api/v1/usuarios'
  }
  private env: Environment | string;

  constructor() {
    this.app = express();
    this.port = process.env.PORT || '3001';
    this.env = process.env.NODE_ENV || Environment.DEVELOPMENT;
    // Métodos iniciales
    this.dbConnection();
    this.middlewares();
    this.routes();
  }

  async dbConnection() {
    try {
      await sequelize.authenticate();
      console.log('Base de datos levantada correctamente');
      logging(false, 'Conexión a base de datos', {});
    } catch (error: any) {
      logging(true, 'Conexión a base de datos', error);
      throw new Error(error);
    }
  }

  middlewares() {
    // CORS
    this.app.use(cors());
    // Lectura del body
    this.app.use(express.json());
    // Carpeta pública
    this.app.use(express.static('public'));
  }

  routes() {
    this.app.use(this.apiPaths.usuarios, userRoutes, camposControl);

    // MIDDLEWARE para cachar errores y generar el log
    this.app.use(errorHandler);
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log('Servidor corriendo en puerto ' + this.port);
    })
  }

}

export default Server;