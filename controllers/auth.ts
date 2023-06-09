import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';

import { db } from '../models/Server';
import { generarJWT } from '../utils/jwt';
import { CREDENCIALES_INVALIDAS } from '../config/mensajes';
import { RequestWithSession, IniciarSesionBody } from '../interfaces';

export const iniciarSesion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body as IniciarSesionBody;
    const correo = username;
    const telefono = username;

    const usuarioBD = await db.Usuario.findOne({
      attributes: {
        exclude: ['usuarioRegistroId', 'fechaRegistro', 'usuarioModificacionId', 'fechaModificacion', 'activo', 'estatus'],
      },
      include: [{
        required: false,
        model: db.Alumno,
        as: 'alumnoAsesor',
        attributes: ['correo'],
        where: {
          [Op.or]: [{ correo }, { telefono }],
        },
      }],
      where: {
        username,
        activo: true,
        estatus: true,
      },
      raw: true,
    });

    if (usuarioBD && usuarioBD.password === password) {
      const { password, ...usuario } = usuarioBD;
      const token = generarJWT({ usuario });
      return res.status(200).send({ ok: true, usuario, token });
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

