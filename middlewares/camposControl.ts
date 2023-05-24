import { NextFunction, Response } from 'express';
import format from 'date-fns/format';

import { RequestWithSession } from '../interfaces/Session';

/* eslint-disable no-restricted-syntax */
const asignarPropiedades = async (objeto: any, propiedad: any, valor: any) => {
  if (Array.isArray(objeto)) {
    objeto.forEach((elemento) => {
      asignarPropiedades(elemento, propiedad, valor);
    });
  } else if (typeof objeto === 'object') {
    objeto[propiedad] = valor;
    for (const key in objeto) {
      if (objeto[key] && (Array.isArray(objeto[key]))) {
        objeto[key].forEach((elemento: any) => {
          asignarPropiedades(elemento, propiedad, valor);
        });
      } else if (objeto[key] && (typeof (objeto[key]) === 'object')) {
        asignarPropiedades(objeto[key], propiedad, valor);
      }
    }
  }
  return objeto;
};

export const camposControl = async (req: RequestWithSession, res: Response, next: NextFunction) => {
  try {
    const { method, body, sesion: { usuario } } = req;
    if (method === 'OPTIONS') return next();
    switch (method) {
      case 'POST':
        req.body = await asignarPropiedades(body, 'usuarioRegistroID', usuario.id);
        break;
      case 'PUT':
        req.body = await asignarPropiedades(body, 'usuarioModificacionID', usuario.id);
        req.body = await asignarPropiedades(body, 'fechaModificacion', format(new Date(), 'YYYY-MM-DD HH:mm:ss'));
        break;
    }
    next();
  } catch (error) {
    return res.status(500).send({ auth: false, message: 'Error al validar el token.', error });
  }
};
