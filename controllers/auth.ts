import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import bcrypt from 'bcrypt';

import { CREDENCIALES_INVALIDAS } from '../config/mensajes';
import { db } from '../models/Server';
import { generarJWT } from '../utils/jwt';

import { RequestWithSession, IniciarSesionBody, UsuarioEnToken } from '../interfaces';

export const iniciarSesion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password = '' } = req.body as IniciarSesionBody;
    const correo = username;
    const telefono = username;

    const usuarioBD = await db.Usuario.findOne({
      attributes: {
        exclude: ['usuarioRegistroId', 'fechaRegistro', 'usuarioModificacionId', 'fechaModificacion', 'habilitado', 'borradoLogico'],
      },
      include: [
        {
          required: false,
          model: db.Asesor,
          as: 'asesor',
          attributes: ['id'],
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Alumno,
            as: 'alumno',
            attributes: ['id', 'correo', 'telefono'],
            where: { habilitado: true },
          }],
        },
        {
          required: false,
          model: db.Tutor,
          as: 'tutor',
          attributes: ['id'],
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Maestro,
            as: 'maestro',
            attributes: ['id', 'correo', 'telefono'],
            where: { habilitado: true },
          }],
        },
      ],
      where: {
        habilitado: true,
        [Op.or]: [
          { username },
          { '$tutor.maestro.correo$': correo },
          { '$tutor.maestro.telefono$': telefono },
          { '$asesor.alumno.correo$': correo },
          { '$asesor.alumno.telefono$': telefono },
        ],
      },
    });

    if (usuarioBD) {
      const { password: usuarioPass, ...usuario } = usuarioBD.toJSON();
      const isMatch = await bcrypt.compare(password, usuarioPass);

      if (isMatch) {
        const token = generarJWT({ usuario });
        return res.status(200).send({ ok: true, usuario, token });
      }
    }

    return res.status(401).send({
      ok: false,
      mensaje: CREDENCIALES_INVALIDAS
    });
  } catch (error: any) {
    res.locals.title = 'Iniciar sesión';
    res.statusCode = 500;
    next(error);
  }
};

export const validarSesion = async (req: RequestWithSession, res: Response, next: NextFunction) => {
  try {
    const { id } = req.sesion.usuario as UsuarioEnToken; 
    logger.debug(req.sesion);

    const usuarioBD = await db.Usuario.findOne({
      attributes: {
        exclude: ['password', 'usuarioRegistroId', 'fechaRegistro', 'usuarioModificacionId', 'fechaModificacion', 'habilitado', 'borradoLogico'],
      },
      include: [
        {
          required: false,
          model: db.Asesor,
          as: 'asesor',
          attributes: ['id'],
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Alumno,
            as: 'alumno',
            attributes: ['id', 'correo', 'telefono'],
            where: { habilitado: true },
          }],
        },
        {
          required: false,
          model: db.Tutor,
          as: 'tutor',
          attributes: ['id'],
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Maestro,
            as: 'maestro',
            attributes: ['id', 'correo', 'telefono'],
            where: { habilitado: true },
          }],
        },
      ],
      where: { id, habilitado: true },
    });

    if (!usuarioBD) {
      return res.status(401).send({
        ok: false,
        mensaje: CREDENCIALES_INVALIDAS
      });
    }

    return res.status(200).send({
      ok: true,
      usuario: usuarioBD.toJSON(),
      token: generarJWT({ usuario: usuarioBD.toJSON() }),
    });
  } catch (error) {
    res.locals.title = 'Validar sesión';
    res.statusCode = 500;
    next(error);
  }
};

