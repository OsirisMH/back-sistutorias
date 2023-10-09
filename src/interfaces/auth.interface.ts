import { Request } from 'express';
import { UsuarioAttributes } from '../models/Usuario';

export interface RequestWithSession extends Request {
  sesion?: any;
};

export interface IniciarSesionBody {
  username?: string;
  correo?: string;
  password?: string;
};

export type UsuarioEnToken = Omit<UsuarioAttributes, 'usuarioRegistroId' | 'fechaRegistro' | 'usuarioModificacionId' | 'fechaModificacion' | 'habilitado' | 'borradoLogico' | 'password'>