import { Request } from 'express';
import { Usuario } from '../models/Usuario';
import { CamposControl } from './modelos.interface';

export interface RequestWithSession extends Request {
  sesion?: any;
};

export interface IniciarSesionBody {
  username?: string;
  correo?: string;
  password?: string;
};