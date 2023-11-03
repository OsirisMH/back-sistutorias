import { AlumnoAttributes } from "../models/Alumno";
import { DetalleAlumnoAttributes } from '../models/DetalleAlumno';
import { CamposControl } from './modelos.interface';

export interface AlumnoBody extends AlumnoAttributes, DetalleAlumnoAttributes { }

export interface AlumnoCreacion extends Omit<AlumnoAttributes, 'id' | CamposControl> {
  detalleAlumno: Omit<DetalleAlumnoAttributes, 'alumnoId' | 'fechaRegistro' | 'fechaModificacion'>;
  usuarioRegistroId: number;
}