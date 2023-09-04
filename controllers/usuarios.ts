import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import { v2 as cloudinary } from 'cloudinary';
import bcrypt from 'bcrypt';
import { sync } from 'rimraf';

import { db } from '../models/Server';
import { UsuarioCreacion } from '../interfaces/usuario.interface';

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
    res.statusCode = 500;
    next(error);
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
    res.locals.title = 'Obtención de lista de usuarios';
    res.statusCode = 500;
    next(error);
  }
}

export const crearUsuario = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log(req.body);
    console.log(req.file);
    const imagen = req.file?.path;
    const { username, password, perfilId, habilitado } = JSON.parse(req.body.usuario) as UsuarioCreacion;


    const saltRounds = parseInt(process.env.SALT_ROUNDS!, 10);
    const hashedPassword = await bcrypt.hash(password, saltRounds!);
    let cloudianryUrl;

    const usuarioConflicto = await db.Usuario.findOne({ where: { username } });
    if (usuarioConflicto) return res.status(409).send({ ok: false, msg: 'El nombre de usuario ya existe' });

    if (imagen) {
      const cloudianryResp = await cloudinary.uploader.upload(
        imagen,
        { public_id: username, tags: `usuarios`, folder: 'usuarios' },
      );
      cloudianryUrl = cloudianryResp.secure_url;
    }

    await db.Usuario.create({
      username,
      password: hashedPassword,
      perfilId,
      habilitado,
      fotoUrl: cloudianryUrl,
    });

    return res.status(200).send({ ok: true });
  } catch (error: any) {
    res.locals.title = 'Creación de usuario';
    res.statusCode = 500;
    next(error);
  } finally {
    if (req.file?.path) sync(req.file?.path);
  }
}
