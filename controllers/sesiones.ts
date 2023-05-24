import { NextFunction, Request, Response } from 'express';
import { db } from '../models/Server';

export const iniciarSesion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    
  } catch (error) {
    res.locals.title = 'Inicio de sesión';
    res.locals.err = error;
    res.status(500).send(error);
    next();
  }
};

