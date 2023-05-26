import { NextFunction, Request, Response } from 'express';
import Sequelize from 'sequelize';

import { db } from '../models/Server';
import { generarJWT } from '../utils/jwt';
import { CREDENCIALES_INVALIDAS } from '../config/mensajes';
import { RequestWithSession, IniciarSesionBody } from '../interfaces';

export const iniciarSesion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { correo, username, password } = req.body as IniciarSesionBody;

    const usuarioBD = await db.Usuario.findOne({
      attributes: {
        exclude: ['usuarioRegistroId', 'fechaRegistro', 'usuarioModificacionId', 'fechaModificacion', 'activo', 'estatus'],
      },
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
      return res.status(200).send({ ok: true, data: usuario, token });
    }

    return res.status(404).send(CREDENCIALES_INVALIDAS);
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

