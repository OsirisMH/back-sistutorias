import chalk from 'chalk';
import cors from 'cors';
import createHttpError from 'http-errors';
import rateLimit from 'express-rate-limit';

export const rateLimitConfig = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 9999, // Limita cada IP a 100 peticiones por 'ventana' (aquí, por 15 minutos)
  standardHeaders: true, // Retorna los headers estándar de la librería `rate-limit`
  legacyHeaders: false, // Deshabilita los `X-RateLimit-*` headers
  message: 'Excediste el límite de peticiones', // Mensaje de error
  handler: (req, res, next) => {
    if (process.env.NODE_ENV === 'development') {
      logger.info(`Cliente con dirección: ${chalk.bold(req.ip)} bloqueado por exceder el límite de peticiones`);
    }
    next(createHttpError(429, 'Excediste el límite de peticiones'));
  },
});

export const corsConfig = cors({
  origin: process.env.CORS_ORIGIN,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
});

