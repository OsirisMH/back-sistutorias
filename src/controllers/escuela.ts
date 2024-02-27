import { NextFunction, Request, Response } from 'express';

import { db } from '../models/Servidor';

export const obtenerGrupos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const grupos = await db.GrupoAcademico.findAll({
      attributes: ['id', 'numeroGrupo', 'grado', 'carreraId'],
      order: [['numeroGrupo', 'ASC'], ['grado', 'ASC']],
    });
  
    return res.status(200).json({ ok: true, grupos });
  } catch (error: any) {
    res.locals.title = 'Obtención de lista de grupos';
    res.statusCode = 500;
    next(error);
  }
}

export const obtenerCarreras = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const carreras = await db.Carrera.findAll({
      attributes: ['id', 'nombre'],
      order: [['nombre', 'ASC']],
    });
  
    return res.status(200).json({ ok: true, carreras });
  } catch (error: any) {
    res.locals.title = 'Obtención de lista de carreras';
    res.statusCode = 500;
    next(error);
  }
}
