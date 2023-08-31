import { Request, Response } from 'express';
import sequelize from '../database/connection';
import Server from '../models/Server';

export const apiEstatus = (req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    msg: 'La API está en línea'
  });
};

export const dbEstatus = async (req: Request, res: Response) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      ok: true,
      msg: 'La base de datos está en línea'
    });
  } catch (error: any) {
    res.status(500).json({
      ok: false,
      msg: 'La base de datos está fuera de línea',
      error,
    });
  }
};

export const mailerEstatus = async (req: Request, res: Response) => {
  try {
    await Server.mailer.verify();
    res.status(200).json({
      ok: true,
      msg: 'El servicio de email está en línea'
    });
  } catch (error: any) {
    res.status(500).json({
      ok: false,
      msg: 'El servicio de email está fuera de línea',
      error,
    });
  }
};
