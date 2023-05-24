import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { AsesorAlumno, AsesorAlumnoId } from './AsesorAlumno';
import type { AsesorMaestro, AsesorMaestroId } from './AsesorMaestro';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { Carrera, CarreraId } from './Carrera';
import type { DetalleAlumno, DetalleAlumnoId } from './DetalleAlumno';
import type { Grupo, GrupoId } from './Grupo';
import type { Maestro, MaestroId } from './Maestro';
import type { Materia, MateriaId } from './Materia';
import type { MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId } from './MateriaAsesoradaAlumno';
import type { MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId } from './MateriaAsesoradaMaestro';
import type { ModuloSistema, ModuloSistemaId } from './ModuloSistema';
import type { Perfil, PerfilId } from './Perfil';
import type { PermisoModulo, PermisoModuloId } from './PermisoModulo';
import type { Tutor, TutorId } from './Tutor';

export interface UsuarioAttributes {
  id: number;
  username: string;
  password: string;
  perfilId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
  alumnoAsesorId?: number;
  maestroAsesorId?: number;
}

export type UsuarioPk = "id";
export type UsuarioId = Usuario[UsuarioPk];
export type UsuarioOptionalAttributes = "id" | "activo" | "estatus" | "usuarioRegistroId" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion" | "alumnoAsesorId" | "maestroAsesorId";
export type UsuarioCreationAttributes = Optional<UsuarioAttributes, UsuarioOptionalAttributes>;

export class Usuario extends Model<UsuarioAttributes, UsuarioCreationAttributes> implements UsuarioAttributes {
  id!: number;
  username!: string;
  password!: string;
  perfilId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
  alumnoAsesorId?: number;
  maestroAsesorId?: number;

  // Usuario belongsTo Alumno via alumnoAsesorId
  alumnoAsesor!: Alumno;
  getAlumnoAsesor!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setAlumnoAsesor!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createAlumnoAsesor!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
  // Usuario belongsTo Maestro via maestroAsesorId
  maestroAsesor!: Maestro;
  getMaestroAsesor!: Sequelize.BelongsToGetAssociationMixin<Maestro>;
  setMaestroAsesor!: Sequelize.BelongsToSetAssociationMixin<Maestro, MaestroId>;
  createMaestroAsesor!: Sequelize.BelongsToCreateAssociationMixin<Maestro>;
  // Usuario belongsTo Perfil via perfilId
  perfil!: Perfil;
  getPerfil!: Sequelize.BelongsToGetAssociationMixin<Perfil>;
  setPerfil!: Sequelize.BelongsToSetAssociationMixin<Perfil, PerfilId>;
  createPerfil!: Sequelize.BelongsToCreateAssociationMixin<Perfil>;
  // Usuario hasMany Alumno via usuarioModificacionId
  alumnos!: Alumno[];
  getAlumnos!: Sequelize.HasManyGetAssociationsMixin<Alumno>;
  setAlumnos!: Sequelize.HasManySetAssociationsMixin<Alumno, AlumnoId>;
  addAlumno!: Sequelize.HasManyAddAssociationMixin<Alumno, AlumnoId>;
  addAlumnos!: Sequelize.HasManyAddAssociationsMixin<Alumno, AlumnoId>;
  createAlumno!: Sequelize.HasManyCreateAssociationMixin<Alumno>;
  removeAlumno!: Sequelize.HasManyRemoveAssociationMixin<Alumno, AlumnoId>;
  removeAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<Alumno, AlumnoId>;
  hasAlumno!: Sequelize.HasManyHasAssociationMixin<Alumno, AlumnoId>;
  hasAlumnos!: Sequelize.HasManyHasAssociationsMixin<Alumno, AlumnoId>;
  countAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Alumno via usuarioRegistroId
  usuarioRegistroAlumnos!: Alumno[];
  getUsuarioRegistroAlumnos!: Sequelize.HasManyGetAssociationsMixin<Alumno>;
  setUsuarioRegistroAlumnos!: Sequelize.HasManySetAssociationsMixin<Alumno, AlumnoId>;
  addUsuarioRegistroAlumno!: Sequelize.HasManyAddAssociationMixin<Alumno, AlumnoId>;
  addUsuarioRegistroAlumnos!: Sequelize.HasManyAddAssociationsMixin<Alumno, AlumnoId>;
  createUsuarioRegistroAlumno!: Sequelize.HasManyCreateAssociationMixin<Alumno>;
  removeUsuarioRegistroAlumno!: Sequelize.HasManyRemoveAssociationMixin<Alumno, AlumnoId>;
  removeUsuarioRegistroAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<Alumno, AlumnoId>;
  hasUsuarioRegistroAlumno!: Sequelize.HasManyHasAssociationMixin<Alumno, AlumnoId>;
  hasUsuarioRegistroAlumnos!: Sequelize.HasManyHasAssociationsMixin<Alumno, AlumnoId>;
  countUsuarioRegistroAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany AsesorAlumno via usuarioModificacionId
  asesorAlumnos!: AsesorAlumno[];
  getAsesorAlumnos!: Sequelize.HasManyGetAssociationsMixin<AsesorAlumno>;
  setAsesorAlumnos!: Sequelize.HasManySetAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  addAsesorAlumno!: Sequelize.HasManyAddAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  addAsesorAlumnos!: Sequelize.HasManyAddAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  createAsesorAlumno!: Sequelize.HasManyCreateAssociationMixin<AsesorAlumno>;
  removeAsesorAlumno!: Sequelize.HasManyRemoveAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  removeAsesorAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  hasAsesorAlumno!: Sequelize.HasManyHasAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  hasAsesorAlumnos!: Sequelize.HasManyHasAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  countAsesorAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany AsesorAlumno via usuarioRegistroId
  usuarioRegistroAsesorAlumnos!: AsesorAlumno[];
  getUsuarioRegistroAsesorAlumnos!: Sequelize.HasManyGetAssociationsMixin<AsesorAlumno>;
  setUsuarioRegistroAsesorAlumnos!: Sequelize.HasManySetAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  addUsuarioRegistroAsesorAlumno!: Sequelize.HasManyAddAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  addUsuarioRegistroAsesorAlumnos!: Sequelize.HasManyAddAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  createUsuarioRegistroAsesorAlumno!: Sequelize.HasManyCreateAssociationMixin<AsesorAlumno>;
  removeUsuarioRegistroAsesorAlumno!: Sequelize.HasManyRemoveAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  removeUsuarioRegistroAsesorAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  hasUsuarioRegistroAsesorAlumno!: Sequelize.HasManyHasAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  hasUsuarioRegistroAsesorAlumnos!: Sequelize.HasManyHasAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  countUsuarioRegistroAsesorAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany AsesorMaestro via usuarioModificacionId
  asesorMaestros!: AsesorMaestro[];
  getAsesorMaestros!: Sequelize.HasManyGetAssociationsMixin<AsesorMaestro>;
  setAsesorMaestros!: Sequelize.HasManySetAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  addAsesorMaestro!: Sequelize.HasManyAddAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  addAsesorMaestros!: Sequelize.HasManyAddAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  createAsesorMaestro!: Sequelize.HasManyCreateAssociationMixin<AsesorMaestro>;
  removeAsesorMaestro!: Sequelize.HasManyRemoveAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  removeAsesorMaestros!: Sequelize.HasManyRemoveAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  hasAsesorMaestro!: Sequelize.HasManyHasAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  hasAsesorMaestros!: Sequelize.HasManyHasAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  countAsesorMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany AsesorMaestro via usuarioRegistroId
  usuarioRegistroAsesorMaestros!: AsesorMaestro[];
  getUsuarioRegistroAsesorMaestros!: Sequelize.HasManyGetAssociationsMixin<AsesorMaestro>;
  setUsuarioRegistroAsesorMaestros!: Sequelize.HasManySetAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  addUsuarioRegistroAsesorMaestro!: Sequelize.HasManyAddAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  addUsuarioRegistroAsesorMaestros!: Sequelize.HasManyAddAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  createUsuarioRegistroAsesorMaestro!: Sequelize.HasManyCreateAssociationMixin<AsesorMaestro>;
  removeUsuarioRegistroAsesorMaestro!: Sequelize.HasManyRemoveAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  removeUsuarioRegistroAsesorMaestros!: Sequelize.HasManyRemoveAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  hasUsuarioRegistroAsesorMaestro!: Sequelize.HasManyHasAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  hasUsuarioRegistroAsesorMaestros!: Sequelize.HasManyHasAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  countUsuarioRegistroAsesorMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Calificacion via usuarioModificacionId
  calificacions!: Calificacion[];
  getCalificacions!: Sequelize.HasManyGetAssociationsMixin<Calificacion>;
  setCalificacions!: Sequelize.HasManySetAssociationsMixin<Calificacion, CalificacionId>;
  addCalificacion!: Sequelize.HasManyAddAssociationMixin<Calificacion, CalificacionId>;
  addCalificacions!: Sequelize.HasManyAddAssociationsMixin<Calificacion, CalificacionId>;
  createCalificacion!: Sequelize.HasManyCreateAssociationMixin<Calificacion>;
  removeCalificacion!: Sequelize.HasManyRemoveAssociationMixin<Calificacion, CalificacionId>;
  removeCalificacions!: Sequelize.HasManyRemoveAssociationsMixin<Calificacion, CalificacionId>;
  hasCalificacion!: Sequelize.HasManyHasAssociationMixin<Calificacion, CalificacionId>;
  hasCalificacions!: Sequelize.HasManyHasAssociationsMixin<Calificacion, CalificacionId>;
  countCalificacions!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Calificacion via usuarioRegistroId
  usuarioRegistroCalificacions!: Calificacion[];
  getUsuarioRegistroCalificacions!: Sequelize.HasManyGetAssociationsMixin<Calificacion>;
  setUsuarioRegistroCalificacions!: Sequelize.HasManySetAssociationsMixin<Calificacion, CalificacionId>;
  addUsuarioRegistroCalificacion!: Sequelize.HasManyAddAssociationMixin<Calificacion, CalificacionId>;
  addUsuarioRegistroCalificacions!: Sequelize.HasManyAddAssociationsMixin<Calificacion, CalificacionId>;
  createUsuarioRegistroCalificacion!: Sequelize.HasManyCreateAssociationMixin<Calificacion>;
  removeUsuarioRegistroCalificacion!: Sequelize.HasManyRemoveAssociationMixin<Calificacion, CalificacionId>;
  removeUsuarioRegistroCalificacions!: Sequelize.HasManyRemoveAssociationsMixin<Calificacion, CalificacionId>;
  hasUsuarioRegistroCalificacion!: Sequelize.HasManyHasAssociationMixin<Calificacion, CalificacionId>;
  hasUsuarioRegistroCalificacions!: Sequelize.HasManyHasAssociationsMixin<Calificacion, CalificacionId>;
  countUsuarioRegistroCalificacions!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Carrera via usuarioModificacionId
  carreras!: Carrera[];
  getCarreras!: Sequelize.HasManyGetAssociationsMixin<Carrera>;
  setCarreras!: Sequelize.HasManySetAssociationsMixin<Carrera, CarreraId>;
  addCarrera!: Sequelize.HasManyAddAssociationMixin<Carrera, CarreraId>;
  addCarreras!: Sequelize.HasManyAddAssociationsMixin<Carrera, CarreraId>;
  createCarrera!: Sequelize.HasManyCreateAssociationMixin<Carrera>;
  removeCarrera!: Sequelize.HasManyRemoveAssociationMixin<Carrera, CarreraId>;
  removeCarreras!: Sequelize.HasManyRemoveAssociationsMixin<Carrera, CarreraId>;
  hasCarrera!: Sequelize.HasManyHasAssociationMixin<Carrera, CarreraId>;
  hasCarreras!: Sequelize.HasManyHasAssociationsMixin<Carrera, CarreraId>;
  countCarreras!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Carrera via usuarioRegistroId
  usuarioRegistroCarreras!: Carrera[];
  getUsuarioRegistroCarreras!: Sequelize.HasManyGetAssociationsMixin<Carrera>;
  setUsuarioRegistroCarreras!: Sequelize.HasManySetAssociationsMixin<Carrera, CarreraId>;
  addUsuarioRegistroCarrera!: Sequelize.HasManyAddAssociationMixin<Carrera, CarreraId>;
  addUsuarioRegistroCarreras!: Sequelize.HasManyAddAssociationsMixin<Carrera, CarreraId>;
  createUsuarioRegistroCarrera!: Sequelize.HasManyCreateAssociationMixin<Carrera>;
  removeUsuarioRegistroCarrera!: Sequelize.HasManyRemoveAssociationMixin<Carrera, CarreraId>;
  removeUsuarioRegistroCarreras!: Sequelize.HasManyRemoveAssociationsMixin<Carrera, CarreraId>;
  hasUsuarioRegistroCarrera!: Sequelize.HasManyHasAssociationMixin<Carrera, CarreraId>;
  hasUsuarioRegistroCarreras!: Sequelize.HasManyHasAssociationsMixin<Carrera, CarreraId>;
  countUsuarioRegistroCarreras!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany DetalleAlumno via usuarioModificacionId
  detalleAlumnos!: DetalleAlumno[];
  getDetalleAlumnos!: Sequelize.HasManyGetAssociationsMixin<DetalleAlumno>;
  setDetalleAlumnos!: Sequelize.HasManySetAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  addDetalleAlumno!: Sequelize.HasManyAddAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  addDetalleAlumnos!: Sequelize.HasManyAddAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  createDetalleAlumno!: Sequelize.HasManyCreateAssociationMixin<DetalleAlumno>;
  removeDetalleAlumno!: Sequelize.HasManyRemoveAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  removeDetalleAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  hasDetalleAlumno!: Sequelize.HasManyHasAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  hasDetalleAlumnos!: Sequelize.HasManyHasAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  countDetalleAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany DetalleAlumno via usuarioRegistroId
  usuarioRegistroDetalleAlumnos!: DetalleAlumno[];
  getUsuarioRegistroDetalleAlumnos!: Sequelize.HasManyGetAssociationsMixin<DetalleAlumno>;
  setUsuarioRegistroDetalleAlumnos!: Sequelize.HasManySetAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  addUsuarioRegistroDetalleAlumno!: Sequelize.HasManyAddAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  addUsuarioRegistroDetalleAlumnos!: Sequelize.HasManyAddAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  createUsuarioRegistroDetalleAlumno!: Sequelize.HasManyCreateAssociationMixin<DetalleAlumno>;
  removeUsuarioRegistroDetalleAlumno!: Sequelize.HasManyRemoveAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  removeUsuarioRegistroDetalleAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  hasUsuarioRegistroDetalleAlumno!: Sequelize.HasManyHasAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  hasUsuarioRegistroDetalleAlumnos!: Sequelize.HasManyHasAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  countUsuarioRegistroDetalleAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Grupo via usuarioModificacionId
  grupos!: Grupo[];
  getGrupos!: Sequelize.HasManyGetAssociationsMixin<Grupo>;
  setGrupos!: Sequelize.HasManySetAssociationsMixin<Grupo, GrupoId>;
  addGrupo!: Sequelize.HasManyAddAssociationMixin<Grupo, GrupoId>;
  addGrupos!: Sequelize.HasManyAddAssociationsMixin<Grupo, GrupoId>;
  createGrupo!: Sequelize.HasManyCreateAssociationMixin<Grupo>;
  removeGrupo!: Sequelize.HasManyRemoveAssociationMixin<Grupo, GrupoId>;
  removeGrupos!: Sequelize.HasManyRemoveAssociationsMixin<Grupo, GrupoId>;
  hasGrupo!: Sequelize.HasManyHasAssociationMixin<Grupo, GrupoId>;
  hasGrupos!: Sequelize.HasManyHasAssociationsMixin<Grupo, GrupoId>;
  countGrupos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Grupo via usuarioRegistroId
  usuarioRegistroGrupos!: Grupo[];
  getUsuarioRegistroGrupos!: Sequelize.HasManyGetAssociationsMixin<Grupo>;
  setUsuarioRegistroGrupos!: Sequelize.HasManySetAssociationsMixin<Grupo, GrupoId>;
  addUsuarioRegistroGrupo!: Sequelize.HasManyAddAssociationMixin<Grupo, GrupoId>;
  addUsuarioRegistroGrupos!: Sequelize.HasManyAddAssociationsMixin<Grupo, GrupoId>;
  createUsuarioRegistroGrupo!: Sequelize.HasManyCreateAssociationMixin<Grupo>;
  removeUsuarioRegistroGrupo!: Sequelize.HasManyRemoveAssociationMixin<Grupo, GrupoId>;
  removeUsuarioRegistroGrupos!: Sequelize.HasManyRemoveAssociationsMixin<Grupo, GrupoId>;
  hasUsuarioRegistroGrupo!: Sequelize.HasManyHasAssociationMixin<Grupo, GrupoId>;
  hasUsuarioRegistroGrupos!: Sequelize.HasManyHasAssociationsMixin<Grupo, GrupoId>;
  countUsuarioRegistroGrupos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Maestro via usuarioModificacionId
  maestros!: Maestro[];
  getMaestros!: Sequelize.HasManyGetAssociationsMixin<Maestro>;
  setMaestros!: Sequelize.HasManySetAssociationsMixin<Maestro, MaestroId>;
  addMaestro!: Sequelize.HasManyAddAssociationMixin<Maestro, MaestroId>;
  addMaestros!: Sequelize.HasManyAddAssociationsMixin<Maestro, MaestroId>;
  createMaestro!: Sequelize.HasManyCreateAssociationMixin<Maestro>;
  removeMaestro!: Sequelize.HasManyRemoveAssociationMixin<Maestro, MaestroId>;
  removeMaestros!: Sequelize.HasManyRemoveAssociationsMixin<Maestro, MaestroId>;
  hasMaestro!: Sequelize.HasManyHasAssociationMixin<Maestro, MaestroId>;
  hasMaestros!: Sequelize.HasManyHasAssociationsMixin<Maestro, MaestroId>;
  countMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Maestro via usuarioRegistroId
  usuarioRegistroMaestros!: Maestro[];
  getUsuarioRegistroMaestros!: Sequelize.HasManyGetAssociationsMixin<Maestro>;
  setUsuarioRegistroMaestros!: Sequelize.HasManySetAssociationsMixin<Maestro, MaestroId>;
  addUsuarioRegistroMaestro!: Sequelize.HasManyAddAssociationMixin<Maestro, MaestroId>;
  addUsuarioRegistroMaestros!: Sequelize.HasManyAddAssociationsMixin<Maestro, MaestroId>;
  createUsuarioRegistroMaestro!: Sequelize.HasManyCreateAssociationMixin<Maestro>;
  removeUsuarioRegistroMaestro!: Sequelize.HasManyRemoveAssociationMixin<Maestro, MaestroId>;
  removeUsuarioRegistroMaestros!: Sequelize.HasManyRemoveAssociationsMixin<Maestro, MaestroId>;
  hasUsuarioRegistroMaestro!: Sequelize.HasManyHasAssociationMixin<Maestro, MaestroId>;
  hasUsuarioRegistroMaestros!: Sequelize.HasManyHasAssociationsMixin<Maestro, MaestroId>;
  countUsuarioRegistroMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Materia via usuarioModificacionId
  materia!: Materia[];
  getMateria!: Sequelize.HasManyGetAssociationsMixin<Materia>;
  setMateria!: Sequelize.HasManySetAssociationsMixin<Materia, MateriaId>;
  addMaterium!: Sequelize.HasManyAddAssociationMixin<Materia, MateriaId>;
  addMateria!: Sequelize.HasManyAddAssociationsMixin<Materia, MateriaId>;
  createMaterium!: Sequelize.HasManyCreateAssociationMixin<Materia>;
  removeMaterium!: Sequelize.HasManyRemoveAssociationMixin<Materia, MateriaId>;
  removeMateria!: Sequelize.HasManyRemoveAssociationsMixin<Materia, MateriaId>;
  hasMaterium!: Sequelize.HasManyHasAssociationMixin<Materia, MateriaId>;
  hasMateria!: Sequelize.HasManyHasAssociationsMixin<Materia, MateriaId>;
  countMateria!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Materia via usuarioRegistroId
  usuarioRegistroMateria!: Materia[];
  getUsuarioRegistroMateria!: Sequelize.HasManyGetAssociationsMixin<Materia>;
  setUsuarioRegistroMateria!: Sequelize.HasManySetAssociationsMixin<Materia, MateriaId>;
  addUsuarioRegistroMaterium!: Sequelize.HasManyAddAssociationMixin<Materia, MateriaId>;
  addUsuarioRegistroMateria!: Sequelize.HasManyAddAssociationsMixin<Materia, MateriaId>;
  createUsuarioRegistroMaterium!: Sequelize.HasManyCreateAssociationMixin<Materia>;
  removeUsuarioRegistroMaterium!: Sequelize.HasManyRemoveAssociationMixin<Materia, MateriaId>;
  removeUsuarioRegistroMateria!: Sequelize.HasManyRemoveAssociationsMixin<Materia, MateriaId>;
  hasUsuarioRegistroMaterium!: Sequelize.HasManyHasAssociationMixin<Materia, MateriaId>;
  hasUsuarioRegistroMateria!: Sequelize.HasManyHasAssociationsMixin<Materia, MateriaId>;
  countUsuarioRegistroMateria!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaAsesoradaAlumno via usuarioModificacionId
  materiaAsesoradaAlumnos!: MateriaAsesoradaAlumno[];
  getMateriaAsesoradaAlumnos!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesoradaAlumno>;
  setMateriaAsesoradaAlumnos!: Sequelize.HasManySetAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  addMateriaAsesoradaAlumno!: Sequelize.HasManyAddAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  addMateriaAsesoradaAlumnos!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  createMateriaAsesoradaAlumno!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesoradaAlumno>;
  removeMateriaAsesoradaAlumno!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  removeMateriaAsesoradaAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  hasMateriaAsesoradaAlumno!: Sequelize.HasManyHasAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  hasMateriaAsesoradaAlumnos!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  countMateriaAsesoradaAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaAsesoradaAlumno via usuarioRegistroId
  usuarioRegistroMateriaAsesoradaAlumnos!: MateriaAsesoradaAlumno[];
  getUsuarioRegistroMateriaAsesoradaAlumnos!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesoradaAlumno>;
  setUsuarioRegistroMateriaAsesoradaAlumnos!: Sequelize.HasManySetAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  addUsuarioRegistroMateriaAsesoradaAlumno!: Sequelize.HasManyAddAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  addUsuarioRegistroMateriaAsesoradaAlumnos!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  createUsuarioRegistroMateriaAsesoradaAlumno!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesoradaAlumno>;
  removeUsuarioRegistroMateriaAsesoradaAlumno!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  removeUsuarioRegistroMateriaAsesoradaAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  hasUsuarioRegistroMateriaAsesoradaAlumno!: Sequelize.HasManyHasAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  hasUsuarioRegistroMateriaAsesoradaAlumnos!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  countUsuarioRegistroMateriaAsesoradaAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaAsesoradaMaestro via usuarioModificacionId
  materiaAsesoradaMaestros!: MateriaAsesoradaMaestro[];
  getMateriaAsesoradaMaestros!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesoradaMaestro>;
  setMateriaAsesoradaMaestros!: Sequelize.HasManySetAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  addMateriaAsesoradaMaestro!: Sequelize.HasManyAddAssociationMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  addMateriaAsesoradaMaestros!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  createMateriaAsesoradaMaestro!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesoradaMaestro>;
  removeMateriaAsesoradaMaestro!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  removeMateriaAsesoradaMaestros!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  hasMateriaAsesoradaMaestro!: Sequelize.HasManyHasAssociationMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  hasMateriaAsesoradaMaestros!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  countMateriaAsesoradaMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaAsesoradaMaestro via usuarioRegistroId
  usuarioRegistroMateriaAsesoradaMaestros!: MateriaAsesoradaMaestro[];
  getUsuarioRegistroMateriaAsesoradaMaestros!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesoradaMaestro>;
  setUsuarioRegistroMateriaAsesoradaMaestros!: Sequelize.HasManySetAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  addUsuarioRegistroMateriaAsesoradaMaestro!: Sequelize.HasManyAddAssociationMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  addUsuarioRegistroMateriaAsesoradaMaestros!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  createUsuarioRegistroMateriaAsesoradaMaestro!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesoradaMaestro>;
  removeUsuarioRegistroMateriaAsesoradaMaestro!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  removeUsuarioRegistroMateriaAsesoradaMaestros!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  hasUsuarioRegistroMateriaAsesoradaMaestro!: Sequelize.HasManyHasAssociationMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  hasUsuarioRegistroMateriaAsesoradaMaestros!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId>;
  countUsuarioRegistroMateriaAsesoradaMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany ModuloSistema via usuarioModificacionId
  moduloSistemas!: ModuloSistema[];
  getModuloSistemas!: Sequelize.HasManyGetAssociationsMixin<ModuloSistema>;
  setModuloSistemas!: Sequelize.HasManySetAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  addModuloSistema!: Sequelize.HasManyAddAssociationMixin<ModuloSistema, ModuloSistemaId>;
  addModuloSistemas!: Sequelize.HasManyAddAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  createModuloSistema!: Sequelize.HasManyCreateAssociationMixin<ModuloSistema>;
  removeModuloSistema!: Sequelize.HasManyRemoveAssociationMixin<ModuloSistema, ModuloSistemaId>;
  removeModuloSistemas!: Sequelize.HasManyRemoveAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  hasModuloSistema!: Sequelize.HasManyHasAssociationMixin<ModuloSistema, ModuloSistemaId>;
  hasModuloSistemas!: Sequelize.HasManyHasAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  countModuloSistemas!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany ModuloSistema via usuarioRegistroId
  usuarioRegistroModuloSistemas!: ModuloSistema[];
  getUsuarioRegistroModuloSistemas!: Sequelize.HasManyGetAssociationsMixin<ModuloSistema>;
  setUsuarioRegistroModuloSistemas!: Sequelize.HasManySetAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  addUsuarioRegistroModuloSistema!: Sequelize.HasManyAddAssociationMixin<ModuloSistema, ModuloSistemaId>;
  addUsuarioRegistroModuloSistemas!: Sequelize.HasManyAddAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  createUsuarioRegistroModuloSistema!: Sequelize.HasManyCreateAssociationMixin<ModuloSistema>;
  removeUsuarioRegistroModuloSistema!: Sequelize.HasManyRemoveAssociationMixin<ModuloSistema, ModuloSistemaId>;
  removeUsuarioRegistroModuloSistemas!: Sequelize.HasManyRemoveAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  hasUsuarioRegistroModuloSistema!: Sequelize.HasManyHasAssociationMixin<ModuloSistema, ModuloSistemaId>;
  hasUsuarioRegistroModuloSistemas!: Sequelize.HasManyHasAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  countUsuarioRegistroModuloSistemas!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Perfil via usuarioModificacionId
  perfils!: Perfil[];
  getPerfils!: Sequelize.HasManyGetAssociationsMixin<Perfil>;
  setPerfils!: Sequelize.HasManySetAssociationsMixin<Perfil, PerfilId>;
  addPerfil!: Sequelize.HasManyAddAssociationMixin<Perfil, PerfilId>;
  addPerfils!: Sequelize.HasManyAddAssociationsMixin<Perfil, PerfilId>;
  createPerfiles!: Sequelize.HasManyCreateAssociationMixin<Perfil>;
  removePerfil!: Sequelize.HasManyRemoveAssociationMixin<Perfil, PerfilId>;
  removePerfils!: Sequelize.HasManyRemoveAssociationsMixin<Perfil, PerfilId>;
  hasPerfil!: Sequelize.HasManyHasAssociationMixin<Perfil, PerfilId>;
  hasPerfils!: Sequelize.HasManyHasAssociationsMixin<Perfil, PerfilId>;
  countPerfils!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Perfil via usuarioRegistroId
  usuarioRegistroPerfils!: Perfil[];
  getUsuarioRegistroPerfils!: Sequelize.HasManyGetAssociationsMixin<Perfil>;
  setUsuarioRegistroPerfils!: Sequelize.HasManySetAssociationsMixin<Perfil, PerfilId>;
  addUsuarioRegistroPerfil!: Sequelize.HasManyAddAssociationMixin<Perfil, PerfilId>;
  addUsuarioRegistroPerfils!: Sequelize.HasManyAddAssociationsMixin<Perfil, PerfilId>;
  createUsuarioRegistroPerfil!: Sequelize.HasManyCreateAssociationMixin<Perfil>;
  removeUsuarioRegistroPerfil!: Sequelize.HasManyRemoveAssociationMixin<Perfil, PerfilId>;
  removeUsuarioRegistroPerfils!: Sequelize.HasManyRemoveAssociationsMixin<Perfil, PerfilId>;
  hasUsuarioRegistroPerfil!: Sequelize.HasManyHasAssociationMixin<Perfil, PerfilId>;
  hasUsuarioRegistroPerfils!: Sequelize.HasManyHasAssociationsMixin<Perfil, PerfilId>;
  countUsuarioRegistroPerfils!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany PermisoModulo via usuarioModificacionId
  permisoModulos!: PermisoModulo[];
  getPermisoModulos!: Sequelize.HasManyGetAssociationsMixin<PermisoModulo>;
  setPermisoModulos!: Sequelize.HasManySetAssociationsMixin<PermisoModulo, PermisoModuloId>;
  addPermisoModulo!: Sequelize.HasManyAddAssociationMixin<PermisoModulo, PermisoModuloId>;
  addPermisoModulos!: Sequelize.HasManyAddAssociationsMixin<PermisoModulo, PermisoModuloId>;
  createPermisoModulo!: Sequelize.HasManyCreateAssociationMixin<PermisoModulo>;
  removePermisoModulo!: Sequelize.HasManyRemoveAssociationMixin<PermisoModulo, PermisoModuloId>;
  removePermisoModulos!: Sequelize.HasManyRemoveAssociationsMixin<PermisoModulo, PermisoModuloId>;
  hasPermisoModulo!: Sequelize.HasManyHasAssociationMixin<PermisoModulo, PermisoModuloId>;
  hasPermisoModulos!: Sequelize.HasManyHasAssociationsMixin<PermisoModulo, PermisoModuloId>;
  countPermisoModulos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany PermisoModulo via usuarioRegistroId
  usuarioRegistroPermisoModulos!: PermisoModulo[];
  getUsuarioRegistroPermisoModulos!: Sequelize.HasManyGetAssociationsMixin<PermisoModulo>;
  setUsuarioRegistroPermisoModulos!: Sequelize.HasManySetAssociationsMixin<PermisoModulo, PermisoModuloId>;
  addUsuarioRegistroPermisoModulo!: Sequelize.HasManyAddAssociationMixin<PermisoModulo, PermisoModuloId>;
  addUsuarioRegistroPermisoModulos!: Sequelize.HasManyAddAssociationsMixin<PermisoModulo, PermisoModuloId>;
  createUsuarioRegistroPermisoModulo!: Sequelize.HasManyCreateAssociationMixin<PermisoModulo>;
  removeUsuarioRegistroPermisoModulo!: Sequelize.HasManyRemoveAssociationMixin<PermisoModulo, PermisoModuloId>;
  removeUsuarioRegistroPermisoModulos!: Sequelize.HasManyRemoveAssociationsMixin<PermisoModulo, PermisoModuloId>;
  hasUsuarioRegistroPermisoModulo!: Sequelize.HasManyHasAssociationMixin<PermisoModulo, PermisoModuloId>;
  hasUsuarioRegistroPermisoModulos!: Sequelize.HasManyHasAssociationsMixin<PermisoModulo, PermisoModuloId>;
  countUsuarioRegistroPermisoModulos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Tutor via usuarioModificacionId
  tutors!: Tutor[];
  getTutors!: Sequelize.HasManyGetAssociationsMixin<Tutor>;
  setTutors!: Sequelize.HasManySetAssociationsMixin<Tutor, TutorId>;
  addTutor!: Sequelize.HasManyAddAssociationMixin<Tutor, TutorId>;
  addTutors!: Sequelize.HasManyAddAssociationsMixin<Tutor, TutorId>;
  createTutor!: Sequelize.HasManyCreateAssociationMixin<Tutor>;
  removeTutor!: Sequelize.HasManyRemoveAssociationMixin<Tutor, TutorId>;
  removeTutors!: Sequelize.HasManyRemoveAssociationsMixin<Tutor, TutorId>;
  hasTutor!: Sequelize.HasManyHasAssociationMixin<Tutor, TutorId>;
  hasTutors!: Sequelize.HasManyHasAssociationsMixin<Tutor, TutorId>;
  countTutors!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Tutor via usuarioRegistroId
  usuarioRegistroTutors!: Tutor[];
  getUsuarioRegistroTutors!: Sequelize.HasManyGetAssociationsMixin<Tutor>;
  setUsuarioRegistroTutors!: Sequelize.HasManySetAssociationsMixin<Tutor, TutorId>;
  addUsuarioRegistroTutor!: Sequelize.HasManyAddAssociationMixin<Tutor, TutorId>;
  addUsuarioRegistroTutors!: Sequelize.HasManyAddAssociationsMixin<Tutor, TutorId>;
  createUsuarioRegistroTutor!: Sequelize.HasManyCreateAssociationMixin<Tutor>;
  removeUsuarioRegistroTutor!: Sequelize.HasManyRemoveAssociationMixin<Tutor, TutorId>;
  removeUsuarioRegistroTutors!: Sequelize.HasManyRemoveAssociationsMixin<Tutor, TutorId>;
  hasUsuarioRegistroTutor!: Sequelize.HasManyHasAssociationMixin<Tutor, TutorId>;
  hasUsuarioRegistroTutors!: Sequelize.HasManyHasAssociationsMixin<Tutor, TutorId>;
  countUsuarioRegistroTutors!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Usuario belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Usuario {
    return Usuario.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    password: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    perfilId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Perfil',
        key: 'id'
      },
      field: 'perfilID'
    },
    activo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    estatus: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    usuarioRegistroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      references: {
        model: 'Usuario',
        key: 'id'
      },
      field: 'usuarioRegistroID'
    },
    fechaRegistro: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('now')
    },
    usuarioModificacionId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Usuario',
        key: 'id'
      },
      field: 'usuarioModificacionID'
    },
    fechaModificacion: {
      type: DataTypes.DATE,
      allowNull: true
    },
    alumnoAsesorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Alumno',
        key: 'id'
      },
      field: 'alumnoAsesorID'
    },
    maestroAsesorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Maestro',
        key: 'id'
      },
      field: 'maestroAsesorID'
    }
  }, {
    sequelize,
    tableName: 'Usuario',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Usuario_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
