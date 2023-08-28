import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import { v2 as cloudinary } from 'cloudinary';
import bcrypt from 'bcrypt';

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

import { db } from '../models/Server';

export const obtenerUsuarios = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const usuarios = await db.Usuario.findAndCountAll({
      attributes: ['id', 'username', 'habilitado'],
      include: [
        {
          model: db.Perfil,
          attributes: ['id', 'nombre'],
          as: 'perfil',
          where: { habilitado: true },
        },
        {
          required: false,
          model: db.Asesor,
          attributes: ['id'],
          as: 'asesor',
          where: { habilitado: true },
          include: [{
            model: db.Alumno,
            attributes: ['id', 'nombre', 'apellido', 'nombreCompleto'],
            as: 'alumno',
            where: { habilitado: true },
          }]
        },
        {
          required: false,
          model: db.Tutor,
          attributes: ['id'],
          as: 'tutor',
          where: { habilitado: true },
          include: [{
            model: db.Maestro,
            attributes: ['id', 'nombre', 'apellido', 'nombreCompleto'],
            as: 'maestro',
            where: { habilitado: true },
          }]
        }
      ]
    });
  
    return res.status(200).send({ ok: true, usuarios });
  } catch (error: any) {
    res.locals.title = 'Obtención de usuarios';
    res.locals.err = error;
    next();
  }
}

export const obtenerListadoUsuarios = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pagina = Number(req.query.pagina || '1');
    const registrosPorPagina = Number(req.query.registrosPorPagina || '5');
    const txtBusqueda = req.query.txtBusqueda || '';

    const usuarios = await db.Usuario.findAndCountAll({
      attributes: ['id', 'username', 'fotoUrl', 'habilitado'],
      include: [
        {
          model: db.Perfil,
          attributes: ['id', 'nombre'],
          as: 'perfil',
          where: { habilitado: true },
        },
        {
          required: false,
          model: db.Asesor,
          attributes: ['id'],
          as: 'asesor',
          where: { habilitado: true },
          include: [{
            model: db.Alumno,
            attributes: ['id', 'nombre', 'apellido', 'nombreCompleto', 'correo'],
            as: 'alumno',
            where: { habilitado: true },
          }]
        },
        {
          required: false,
          model: db.Tutor,
          attributes: ['id'],
          as: 'tutor',
          where: { habilitado: true },
          include: [{
            model: db.Maestro,
            attributes: ['id', 'nombre', 'apellido', 'nombreCompleto', 'correo'],
            as: 'maestro',
            where: { habilitado: true },
          }]
        }
      ],
      limit: registrosPorPagina,
      offset: (pagina - 1 || 0) * registrosPorPagina,
      order: [['username', 'ASC']],
      where: {
        [Op.and]: [
          txtBusqueda ? {
            [Op.or]: [
              { username: { [Op.like]: `%${txtBusqueda}%` } },
              { '$perfil.nombre$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$asesor.alumno.nombre$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$asesor.alumno.apellido$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$tutor.maestro.nombre$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$tutor.maestro.apellido$': { [Op.like]: `%${txtBusqueda}%` } },
            ]
          } : {}
        ]
      }
    });
  
    return res.status(200).send({ ok: true, usuarios });
  } catch (error: any) {
    res.locals.title = 'Obtención de listado de usuarios';
    res.locals.err = error;
    next();
  }
}

export const crearUsuario = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password, perfilId, habilitado } = req.body;
    const saltRounds = parseInt(process.env.SALT_ROUNDS!, 10);
    const hashedPassword = await bcrypt.hash(password, saltRounds!);

    const usuarioConflicto = await db.Usuario.findOne({ where: { username } });

    if (usuarioConflicto) {
      return res.status(409).send({ ok: false, msg: 'El nombre de usuario ya existe' });
    }

    // const cloudianryResp = await cloudinary.uploader.upload(
    //   "https://upload.wikimedia.org/wikipedia/commons/a/ae/Olympic_flag.jpg",
    //   { public_id: "olympic_flag" }
    // );

    await db.Usuario.create({
      username,
      password: hashedPassword,
      perfilId,
      habilitado
    });
  
    return res.status(200).send({ ok: true });
  } catch (error: any) {
    res.locals.title = 'Registro de usuario';
    res.locals.err = error;
    next();
  }
}

export const putUsuario = async (req: Request, res: Response) => {
  return res.status(200).send("Put");
}

export const deleteUsuario = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await db.Usuario.destroy({ where: { id } });
    return res.status(200).send({ ok: true });
  } catch (error: any) {
    res.locals.title = 'Eliminación de usuario';
    res.locals.err = error;
    next();
  }
}