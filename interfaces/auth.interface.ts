import { Request } from 'express';

export interface RequestWithSession extends Request {
  sesion?: any;
};

export interface IniciarSesionBody {
  username?: string;
  correo?: string;
  password?: string;
};