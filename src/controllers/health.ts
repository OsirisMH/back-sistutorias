import { Request, Response } from 'express';
import sequelize from '../database/conexion';
import Servidor from '../models/Servidor';

export const apiEstatus = (req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    mensaje: 'La API está en línea'
  });
};

export const dbEstatus = async (req: Request, res: Response) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      ok: true,
      mensaje: 'La base de datos está en línea'
    });
  } catch (error: any) {
    res.status(500).json({
      ok: false,
      mensaje: 'La base de datos está fuera de línea',
      error,
    });
  }
};

export const mailerEstatus = async (req: Request, res: Response) => {
  try {
    await Servidor.mailer.verify();
    res.status(200).json({
      ok: true,
      mensaje: 'El servicio de email está en línea'
    });
  } catch (error: any) {
    res.status(500).json({
      ok: false,
      mensaje: 'El servicio de email está fuera de línea',
      error,
    });
  }
};
