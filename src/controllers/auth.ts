import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import bcrypt from 'bcrypt';

import { CREDENCIALES_INVALIDAS } from '../config/mensajes';
import { db } from '../models/Servidor';
import { generarJWT } from '../utils/jwt';

import { RequestWithSession, IniciarSesionBody, UsuarioEnToken } from '../interfaces';

export const iniciarSesion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password = '' } = req.body as IniciarSesionBody;
    const correoElectronico = username;
    const telefono = username;

    const usuarioBD = await db.Usuario.findOne({
      attributes: ['id', 'username', 'password', 'correoElectronico', 'telefono', 'foto'],
      include: [
        {
          model: db.Rol,
          as: 'rol',
          attributes: ['id', 'nombre'],
          where: { habilitado: true },
        },
        {
          required: false,
          model: db.Alumno,
          as: 'alumno',
          attributes: ['id', 'nombre', 'apellido'],
          where: { habilitado: true },
          // include: [{
          //   required: false,
          //   model: db.Alumno,
          //   as: 'alumno',
          //   attributes: {
          //     exclude: ['fechaModificacion', 'fechaRegistro', 'usuarioModificacionId', 'usuarioRegistroId', 'habilitado']
          //   },
          //   where: { habilitado: true },
          // }],
        },
        {
          required: false,
          model: db.Maestro,
          as: 'maestro',
          attributes: ['id', 'nombre', 'apellido'],
          where: { habilitado: true },
          // include: [{
          //   required: false,
          //   model: db.Maestro,
          //   as: 'maestro',
          //   attributes: {
          //     exclude: ['fechaModificacion', 'fechaRegistro', 'usuarioModificacionId', 'usuarioRegistroId', 'habilitado']
          //   },
          //   where: { habilitado: true },
          // }],
        },
      ],
      where: {
        habilitado: true,
        [Op.or]: [
          { correoElectronico },
          { telefono },
          { username },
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

    const usuarioBD = await db.Usuario.findOne({
      attributes: ['id', 'username', 'password', 'correoElectronico', 'telefono', 'foto'],
      include: [
        {
          model: db.Rol,
          as: 'rol',
          attributes: ['id', 'nombre'],
          where: { habilitado: true },
        },
        {
          required: false,
          model: db.Alumno,
          as: 'alumno',
          attributes: ['id', 'nombre', 'apellido'],
          where: { habilitado: true },
          // include: [{
          //   required: false,
          //   model: db.Alumno,
          //   as: 'alumno',
          //   attributes: {
          //     exclude: ['fechaModificacion', 'fechaRegistro', 'usuarioModificacionId', 'usuarioRegistroId', 'habilitado']
          //   },
          //   where: { habilitado: true },
          // }],
        },
        {
          required: false,
          model: db.Maestro,
          as: 'maestro',
          attributes: ['id', 'nombre', 'apellido'],
          where: { habilitado: true },
          // include: [{
          //   required: false,
          //   model: db.Maestro,
          //   as: 'maestro',
          //   attributes: {
          //     exclude: ['fechaModificacion', 'fechaRegistro', 'usuarioModificacionId', 'usuarioRegistroId', 'habilitado']
          //   },
          //   where: { habilitado: true },
          // }],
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

