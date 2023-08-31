import express, { Application } from 'express';
import { rateLimit } from 'express-rate-limit';
import { NetworkInterfaceInfo, networkInterfaces } from 'os';
import cors from 'cors';
import nodemailer from 'nodemailer';
import chalk from 'chalk';

import healthRoutes from '../routes/health';
import sessionRoutes from '../routes/auth';
import userRoutes from '../routes/usuario';

import sequelize from '../database/connection';
import { initModels } from './init-models';

import { errorHandler } from '../middlewares/errorHandler';
import { httpLoggerMiddleware, log } from '../utils/logger';

import { Environment } from '../interfaces';

export const db = { ...initModels(sequelize) };

class Server {
  private app: Application;
  private port: string;
  private env: Environment | string;
  private errors: any[] = [];

  private apiPaths = {
    auth: '/api/v1/auth',
    usuarios: '/api/v1/usuarios',
    health: '/health',
  }

  static mailer: nodemailer.Transporter;

  constructor() {
    this.app = express();
    this.port = process.env.PORT || '3001';
    this.env = process.env.NODE_ENV || Environment.DEVELOPMENT;
  }

  public async init() {
    try {
      /** Inicializar la base de datos */
      logger.log({level: 'server', message: `🌍 Entorno de ejecución => ${chalk.bold(this.env)}`});
  
      /** Método para inicializar el servidor */
      await this.dbConnection();
      this.middlewares();
      this.routes();
      
      /** Iniciar el servicio de email */
      await this.setupEmailService();
  
      /** Iniciar el servidor */
      this.listen();
    } catch (error: any) {
      throw new Error(error);
    }
  }

  private async dbConnection() {
    try {
      await sequelize.authenticate();
      logger.log({level: 'server', message: `🔍 Conexión a base de datos: ✅ Exitosa`});
      log(false, 'Conexión a base de datos', 'Exitosa')
    } catch (error: any) {
      log(true, 'Conexión a base de datos', error);
      logger.log({level: 'error', message: `🔍 Conexión a base de datos: ❌ Fallida`});
      this.errors.push(error);
    }
  }

  private async setupEmailService() {
    try {
      // Configurar el servicio de email
      Server.mailer = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // Verificar el servicio de email
      await Server.mailer.verify();

      logger.log({level: 'server', message: `📧 Servicio de email: ✅ Listo`});
    } catch (error: any) {
      logger.log({level: 'error', message: `📧 Servicio de email: ❌ Fallido`});
      log(true, 'Servicio de email', error)
    }
  }

  private middlewares() {
    // CORS
    this.app.use(cors({
      origin: process.env.CORS_ORIGIN,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    }));
    // Lectura del body
    this.app.use(express.json());
    // Carpeta pública
    this.app.use(express.static('public'));
    // HTTP Logger
    this.app.use(httpLoggerMiddleware);
    // Rate limiter
    this.app.use(rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100, // 100 peticiones
    }));
  }

  private routes() {
    // Rutas de la aplicación
    this.app.use(this.apiPaths.health, healthRoutes);
    this.app.use(this.apiPaths.auth, sessionRoutes);
    this.app.use(this.apiPaths.usuarios, userRoutes);

    // Middleware para cachar errores y generar el log
    this.app.use(errorHandler);
  }

  private getLocalIp() {
    const nets: NodeJS.Dict<NetworkInterfaceInfo[]> = networkInterfaces();
    const results = Object.create(null);
  
    for (const name of Object.keys(nets)) {
      for (const net of nets[name]!) {
        const familyV4Value = typeof net.family === 'string' ? 'IPv4' : 4;
        if (net.family === familyV4Value && !net.internal) {
          if (!results[name]) {
            results[name] = [];
          }
          results[name].push(net.address);
        }
      }
    }
  
    if (process.platform === 'darwin') {
      return results.en0[0];
    }
  }

  public listen() {
    if (this.errors.length > 0) {
      throw(this.errors.map(error => error.message).join('\n'));
    }

    this.app.listen(this.port, () => {
      const localIp = this.getLocalIp();
      logger.log({ level: 'server', message: `🚀 Servidor corriendo en ${chalk.bold(`http://${localIp}:${this.port}`)}` });
    })
  }
}

export default Server;