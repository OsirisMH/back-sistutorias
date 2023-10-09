import { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import { v2 as cloudinary } from 'cloudinary';
import bcrypt from 'bcrypt';
import { sync as removeFile } from 'rimraf';

import { db } from '../models/Servidor';
import { UsuarioCreacion } from '../interfaces/usuario.interface';
import { bienvenidaUsuario } from '../utils/correos';
import { ERROR_INTERNO } from '../config/mensajes';

export const obtenerUsuarios = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const usuarios = await db.Usuario.findAndCountAll({
      attributes: ['id', 'username', 'habilitado'],
      include: [
        {
          model: db.Rol,
          attributes: ['id', 'nombre'],
          as: 'rol',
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
      attributes: ['id', 'username', 'foto', 'correoElectronico', 'habilitado'],
      include: [
        {
          model: db.Rol,
          attributes: ['id', 'nombre'],
          as: 'rol',
          where: { habilitado: true },
        },
        {
          required: false,
          model: db.Alumno,
          attributes: ['id', 'nombre', 'apellido'],
          as: 'alumno',
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Asesor,
            attributes: ['alumnoId'],
            as: 'asesor',
            where: { habilitado: true },
          }]
        },
        {
          required: false,
          model: db.Maestro,
          attributes: ['id', 'nombre', 'apellido'],
          as: 'maestro',
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Tutor,
            attributes: ['maestroId'],
            as: 'tutor',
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
              { '$rol.nombre$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$alumno.nombre$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$alumno.apellido$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$maestro.nombre$': { [Op.like]: `%${txtBusqueda}%` } },
              { '$maestro.apellido$': { [Op.like]: `%${txtBusqueda}%` } },
            ]
          } : {}
        ]
      }
    });
  
    return res.status(200).send({ ok: true, ...usuarios });
  } catch (error: any) {
    res.locals.title = 'Obtención de lista de usuarios';
    res.statusCode = 500;
    next(error);
  }
}

export const obtenerUsuarioPorId = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;

    const usuario = await db.Usuario.findByPk(id, {
      attributes: ['id', 'username', 'foto', 'correoElectronico', 'habilitado'],
      include: [
        {
          model: db.Rol,
          attributes: ['id', 'nombre'],
          as: 'rol',
          where: { habilitado: true },
        },
        {
          required: false,
          model: db.Alumno,
          attributes: ['id', 'nombre', 'apellido'],
          as: 'alumno',
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Asesor,
            attributes: ['alumnoId'],
            as: 'asesor',
            where: { habilitado: true },
          }]
        },
        {
          required: false,
          model: db.Maestro,
          attributes: ['id', 'nombre', 'apellido'],
          as: 'maestro',
          where: { habilitado: true },
          include: [{
            required: false,
            model: db.Tutor,
            attributes: ['maestroId'],
            as: 'tutor',
            where: { habilitado: true },
          }]
        }
      ],
      raw: true,
      nest: true,
    });
  
    return res.status(200).send({ ok: true, ...usuario });
  } catch (error: any) {
    res.locals.title = 'Obtención de un usuario por su id';
    res.statusCode = 500;
    next(error);
  }
}

export const crearUsuario = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const imagen = req.file?.path;
    const {
      username,
      correoElectronico,
      password,
      rolId,
      alumnoId,
      maestroId,
      habilitado,
    } = JSON.parse(req.body.usuario) as UsuarioCreacion;

    const usuarioConflicto = await db.Usuario.findOne({ where: { username, correoElectronico }, raw: true });
    
    if (usuarioConflicto?.username === username) {
      return res.status(409).send({ ok: false, mensaje: 'Username no disponible, por favor utilice otro' });
    }

    if (usuarioConflicto?.correoElectronico === correoElectronico) {
      return res.status(409).send({ ok: false, mensaje: 'Correo electrónico no disponible, por favor utilice otro' });
    }

    const saltRounds = parseInt(process.env.SALT_ROUNDS!, 10);
    const hashedPassword = await bcrypt.hash(password, saltRounds!);

    const usuarioCreacion: UsuarioCreacion = {
      username,
      password: hashedPassword,
      correoElectronico,
      rolId,
      habilitado,
    };

    if (alumnoId) usuarioCreacion.alumnoId = alumnoId;
    if (maestroId) usuarioCreacion.maestroId = maestroId;

    if (imagen) {
      const cloudianryResp = await cloudinary.uploader.upload(
        imagen,
        { public_id: username, tags: `usuarios`, folder: 'usuarios' },
      );
      usuarioCreacion.foto = cloudianryResp.secure_url;
    }

    await db.Usuario.create(usuarioCreacion);    
    const fueEnviado = await bienvenidaUsuario(correoElectronico, username);

    if (!fueEnviado) return res.status(201).send({ ok: false, mensaje: 'Usuario creado correctamente, el correo de bienvenida no pudo ser enviado' });
    return res.status(201).send({ ok: true, mensaje: 'Usuario creado correctamente' });
  } catch (error: any) {
    logger.debug(error);
    res.locals.title = 'Creación de usuario';
    res.statusCode = 500;
    next(error);
  } finally {
    if (req.file?.path) removeFile(req.file?.path);
  }
}

export const actualizarUsuario = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const imagen = req.file?.path;
    const {
      username,
      correoElectronico,
      password,
      rolId,
      alumnoId,
      maestroId,
      habilitado,
    } = JSON.parse(req.body.usuario) as UsuarioCreacion;

    const usuarioModificado: Partial<UsuarioCreacion> = {
      username,
      correoElectronico,
      rolId,
      alumnoId,
      maestroId,
      habilitado,
    };

    if (password) {
      const saltRounds = parseInt(process.env.SALT_ROUNDS!, 10);
      const hashedPassword = await bcrypt.hash(password, saltRounds!);
      usuarioModificado.password = hashedPassword;
    }    

    const usuarioConflicto = await db.Usuario.findOne({ where: { username } });
    if (usuarioConflicto) return res.status(409).send({ ok: false, mensaje: 'Username no disponible, por favor utilice otro' });

    if (imagen) {
      const cloudianryResp = await cloudinary.uploader.upload(
        imagen,
        { public_id: username, tags: `usuarios`, folder: 'usuarios' },
      );
      usuarioModificado.foto = cloudianryResp.secure_url;
    }

    await db.Usuario.update(usuarioModificado, { where: { id } });

    return res.status(201).send({ ok: true });
  } catch (error: any) {
    res.locals.title = 'Actualización de usuario';
    res.statusCode = 500;
    next(error);
  } finally {
    if (req.file?.path) removeFile(req.file?.path);
  }
}

export const eliminarUsuario = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const listaId = req.query.listaId as string;

    if (id) await db.Usuario.destroy({ where: { id } });
    else if (listaId) await db.Usuario.destroy({ where: { id: { [Op.in]: listaId.split(',') }}});
    else return res.status(400).send({ ok: false, mensaje: 'No se proporcionó el elemento a eliminar' });
  
    return res.status(201).send({ ok: true, mensaje: `Usuario ${id ? 'eliminado' : 'eliminados'} correctamente` });
  } catch (error: any) {
    res.locals.title = 'Eliminación de usuario por id';
    res.statusCode = 500;
    next(error);
  }
}

export const obtenerPersonasDisponibles = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const alumnosBd = db.Alumno.findAll({
      attributes: ['id', 'nombre', 'apellido'],
      include: [{
        required: false,
        model: db.Usuario,
        as: 'usuario',
        attributes: ['id', 'alumno_id'],
      }],
      where: {
        habilitado: true,
        '$usuario.alumno_id$': {
          [Op.is]: null
        }
      }
    });

    const maestrosBd = db.Maestro.findAll({
      attributes: ['id', 'nombre', 'apellido'],
      include: [{
        required: false,
        model: db.Usuario,
        as: 'usuario',
        attributes: ['id', 'maestro_id'],
        where: { id: null },
      }],
      where: {
        habilitado: true,
        '$usuario.maestro_id$': {
          [Op.is]: null
        }
      }
    });

    const [ alumnos, maestros ] = await Promise.all([alumnosBd, maestrosBd]);
  
    return res.status(200).send({ ok: true, alumnos, maestros });
  } catch (error: any) {
    res.locals.title = 'Obtención de alumnos y tutores que no cuenten con un usuario';
    res.statusCode = 500;
    next(error);
  }
}