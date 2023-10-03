import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';

import { db } from '../models/Servidor';

export const obtenerListadoAlumnos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      q,
      pagina,
      registrosPorPagina,
      sinUsuario,
      habilitado,
    } = req.query;

    const alumnos = await db.Alumno.findAndCountAll({
      attributes: {
        exclude: ['usuarioRegistroId', 'usuarioModificacionId', 'fechaRegistro', 'fechaModificacion', 'borradoLogico']
      },
      limit: Number(registrosPorPagina),
      offset: (Number(pagina) - 1 || 0) * Number(registrosPorPagina),
      order: [['nombre', 'ASC']],
      include: [{
        required: false,
        model: db.Usuario,
        as: 'usuario',
        attributes: ['id', 'alumno_id'],
      }],
      where: {
        // Busqueda por nombre o apellido
        [Op.and]: [
          sinUsuario ? {
            '$usuario.alumno_id$': { [Op.is]: null },
          } : {},

          habilitado ? {
            habilitado: Number(habilitado) === 1,
          } : {},

          q ? {
            [Op.or]: [
              { numeroCuenta: { [Op.iLike]: `%${q}%` } },
              { nombre: { [Op.iLike]: `%${q}%` } },
              { apellido: { [Op.iLike]: `%${q}%` } },
            ]
          } : {}
        ]
      },
    });
  
    return res.status(200).send({ ok: true, ...alumnos });
  } catch (error: any) {
    res.locals.title = 'Obtención de lista de usuarios';
    res.statusCode = 500;
    next(error);
  }
}
