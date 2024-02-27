import { UsuarioAttributes } from '../models/Usuario';

export interface UsuarioCreacion extends Partial<UsuarioAttributes> {
  username: string;
  password: string;
  correoElectronico: string;
  rolId: number;
}

interface Alumno {
  id: number;
  nombre: string;
  apellido: string;
  asesor: null;
}

interface Maestro {
  id: number;
  nombre: string;
  apellido: string;
  tutor: null;  
}
