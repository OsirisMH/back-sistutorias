import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';

import { db } from '../models/Servidor';
import { AlumnoBody, AlumnoCreacion } from '../interfaces/alumno.interface';

export const obtenerListadoAlumnos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      q,
      pagina,
      registrosPorPagina,
      habilitado,
    } = req.query;

    const alumnos = await db.Alumno.findAndCountAll({
      attributes: {
        exclude: ['usuarioRegistroId', 'usuarioModificacionId', 'fechaRegistro', 'fechaModificacion', 'borradoLogico']
      },
      limit: Number(registrosPorPagina),
      offset: (Number(pagina) - 1 || 0) * Number(registrosPorPagina),
      order: [['nombre', 'ASC']],
      include: [
        {
          required: false,
          model: db.DetalleAlumno,
          as: 'detalleAlumno',
          attributes: {
            exclude: ['usuarioRegistroId', 'usuarioModificacionId', 'fechaRegistro', 'fechaModificacion', 'borradoLogico']
          },
        },
        {
          model: db.Carrera,
          as: 'carrera',
          attributes: ['nombre'],
          where: {
            habilitado: true,
          },
        },
        {
          model: db.GrupoAcademico,
          as: 'grupoAcademico',
          attributes: ['grado', 'numeroGrupo'],
          where: {
            habilitado: true,
          },
        }
      ],
      where: {
        [Op.and]: [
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

export const registrarAlumno = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      numeroCuenta,
      nombre,
      apellido,
      telefono,
      correoElectronico,
      habilitado,
      carreraId,
      fechaIngreso,
      fechaCulminacion,
      grupoAcademicoId,
      becado,
      deportista,
      casaDeEstudiante,
      trabaja,
      padreDeFamilia,
      foraneo,
      condicionEspecial,
      usuarioRegistroId,
    } = req.body as AlumnoBody;

    const usuarioConflicto = await db.Alumno.findOne({
      where: {
        [Op.or]: [
          { numeroCuenta },
          { correoElectronico },
        ],
      },
      raw: true
    });

    const alumnoCreacion: AlumnoCreacion = {
      numeroCuenta,
      nombre,
      apellido,
      telefono,
      correoElectronico,
      habilitado,
      carreraId,
      fechaIngreso,
      fechaCulminacion,
      grupoAcademicoId,
      usuarioRegistroId,
      detalleAlumno: {
        becado,
        deportista,
        casaDeEstudiante,
        trabaja,
        padreDeFamilia,
        foraneo,
        condicionEspecial,
        usuarioRegistroId,
      }
    };

    await db.Alumno.create(alumnoCreacion, {
      include: [{
        model: db.DetalleAlumno,
        as: 'detalleAlumno',
      }]
    });    

    return res.status(201).send({ ok: true, mensaje: 'Alumno registrado exitosamente' });
  } catch (error: any) {
    res.locals.title = 'Creación de alumno';
    res.statusCode = 500;
    next(error);
  }
}