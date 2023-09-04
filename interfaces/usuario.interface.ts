import { UsuarioAttributes } from '../models/Usuario';

export interface UsuarioCreacion extends Partial<UsuarioAttributes> {
  username: string;
  password: string;
  perfilId: number;
};