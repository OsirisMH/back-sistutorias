import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import bcrypt from 'bcrypt';

import { db } from '../models/Server';
import { generarJWT } from '../utils/jwt';
import { CREDENCIALES_INVALIDAS } from '../config/mensajes';
import { RequestWithSession, IniciarSesionBody } from '../interfaces';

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
            where: {
              [Op.or]: [{ correo }, { telefono }],
              habilitado: true,
            },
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
            where: {
              [Op.or]: [{ correo }, { telefono }],
              habilitado: true,
            },
          }],
        },
      ],
      where: {
        username,
        habilitado: true,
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
    res.locals.title = 'Inicio de sesión';
    res.locals.err = error;
    next();
  }
};

export const validarSesion = async (req: RequestWithSession, res: Response, next: NextFunction) => {
  try {
    const { usuario } = req.sesion;
    const usuarioInfo = { id: usuario.id };

    return res.status(200).send({
      usuario: usuarioInfo,
      token: generarJWT({ usuario: usuarioInfo }),
    });
  } catch (error) {
    res.locals.title = 'Válidar sesión';
    res.locals.err = error;
    res.status(500).send(error);
    next();
  }
};

