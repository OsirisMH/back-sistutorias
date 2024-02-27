import express, { Application } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import { Transporter } from 'nodemailer';
import chalk from 'chalk';
import compression from 'compression';
import helmet from 'helmet';
import morgan from 'morgan';

import alumnoRoutes  from '../routes/alumno';
import escuelaRoutes from '../routes/escuela';
import healthRoutes  from '../routes/health';
import sessionRoutes from '../routes/auth';
import userRoutes    from '../routes/usuario';

import sequelize from '../database/conexion';
import { initModels } from './init-models';

import { manejadorError } from '../middlewares';

import { rateLimitConfig, corsConfig } from '../config/servidor';
import { obtenerIpLocal } from '../utils/funciones';
import { mailer } from '../utils/mailer';

import { Environment } from '../interfaces';

export const db = { ...initModels(sequelize) };

class Servidor {
  private app: Application;
  private env: Environment | string;
  private errors: any[] = [];
  private estatusServicios = { baseDeDatos: false, mail: false }
  private port: string;

  private rutas = {
    auth: '/api/v1/auth',
    usuarios: '/api/v1/usuarios',
    alumnos: '/api/v1/alumnos',
    health: '/health',
    escuela: '/api/v1/escuela',
  }

  static mailer: Transporter;

  constructor() {
    this.app = express();
    this.port = process.env.PORT || '3001';
    this.env = process.env.NODE_ENV || Environment.DEVELOPMENT;
  }

  public async init() {
    try {
      /** Método para inicializar el servidor */
      await Promise.all([
        this.initializeDatabase(),
        this.initializeMailService(),
      ])
      cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET 
      });

      this.middlewares();
      this.routes();

      // Middleware para cachar errores y generar el log
      this.app.use(manejadorError);
  
      /** Iniciar el servidor */
      this.listen();
    } catch (error: any) {
      throw new Error(error);
    }
  }

  private async initializeDatabase() {
    try {
      await sequelize.authenticate();
      this.estatusServicios.baseDeDatos = true;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  private async initializeMailService() {
    try {
      // Configurar el servicio de email
      Servidor.mailer = mailer;

      // Verificar el servicio de email
      await Servidor.mailer.verify();

      // Registrar el estatus del servicio de email
      this.estatusServicios.mail = true;
    } catch (error: any) {
      this.estatusServicios.mail = false;
    }
  }

  private middlewares() {
    // HTTP Logger
    this.app.use(morgan('dev'));
    
    // Rate limiter
    this.app.use(rateLimitConfig);

    // CORS
    this.app.use(corsConfig);

    // Helmet
    this.app.use(helmet({
      strictTransportSecurity: { // HSTS
        maxAge: 31536000, // 1 año
        includeSubDomains: false,
        preload: true,
      },
    }));

    // Lectura del body
    this.app.use(express.json());

    // Compresión
    this.app.use(compression());

    // Carpeta pública
    // this.app.use(express.static('public'));
  }

  private routes() {
    // Rutas de la aplicación
    this.app.use(this.rutas.health, healthRoutes);
    this.app.use(this.rutas.auth, sessionRoutes);
    this.app.use(this.rutas.usuarios, userRoutes);
    this.app.use(this.rutas.alumnos, alumnoRoutes);
    this.app.use(this.rutas.escuela, escuelaRoutes);
  }

  public listen() {
    if (this.errors.length > 0) {
      throw(this.errors.map(error => error.message).join('\n'));
    }

    this.app.listen(this.port, () => {
      logger.server(`🌍 Entorno de ejecución => ${chalk.bold(this.env)}`);
      
      if (this.env === Environment.DEVELOPMENT) {
        const localIp = obtenerIpLocal();
        logger.server(`🚀 Servidor corriendo sobre => ${chalk.bold(`http://${localIp}:${this.port}`)}`);
      } else {
        logger.log({ level: 'server', message: `🚀 Servidor corriendo sobre puerto ${chalk.bold(this.port)}` });
      }

      Object.entries(this.estatusServicios).forEach(([servicio, estatus]) => {
        logger.server(`${estatus ? chalk.green('✅') : chalk.red('❌')} Servicio de ${chalk.bold(servicio.replace(/([A-Z])/g, ' $1').trim().toLowerCase())}`);
      });
    })
  }
}

export default Servidor;