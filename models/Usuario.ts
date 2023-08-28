import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { Asesor, AsesorCreationAttributes, AsesorId } from './Asesor';
import type { Aula, AulaId } from './Aula';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { Carrera, CarreraId } from './Carrera';
import type { DetalleAlumno, DetalleAlumnoId } from './DetalleAlumno';
import type { GrupoAcademico, GrupoAcademicoId } from './GrupoAcademico';
import type { Maestro, MaestroId } from './Maestro';
import type { Materia, MateriaId } from './Materia';
import type { MateriaAsesorada, MateriaAsesoradaId } from './MateriaAsesorada';
import type { MateriaMaestro, MateriaMaestroId } from './MateriaMaestro';
import type { ModuloSistema, ModuloSistemaId } from './ModuloSistema';
import type { Perfil, PerfilId } from './Perfil';
import type { PermisoModulo, PermisoModuloId } from './PermisoModulo';
import type { Tutor, TutorCreationAttributes, TutorId } from './Tutor';
import type { TutorGrupo, TutorGrupoId } from './TutorGrupo';

export interface UsuarioAttributes {
  id: number;
  username: string;
  password: string;
  perfilId: number;
  fotoUrl?: string;
  habilitado: boolean;
  borradoLogico?: Date;
  usuarioRegistroId?: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
}

export type UsuarioPk = "id";
export type UsuarioId = Usuario[UsuarioPk];
export type UsuarioOptionalAttributes = "id" | "fotoUrl" | "habilitado" | "borradoLogico" | "usuarioRegistroId" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion";
export type UsuarioCreationAttributes = Optional<UsuarioAttributes, UsuarioOptionalAttributes>;

export class Usuario extends Model<UsuarioAttributes, UsuarioCreationAttributes> implements UsuarioAttributes {
  id!: number;
  username!: string;
  password!: string;
  perfilId!: number;
  fotoUrl?: string;
  habilitado!: boolean;
  borradoLogico?: Date;
  usuarioRegistroId?: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;

  // Usuario belongsTo Perfil via perfilId
  perfilPerfil!: Perfil;
  getPerfilPerfil!: Sequelize.BelongsToGetAssociationMixin<Perfil>;
  setPerfilPerfil!: Sequelize.BelongsToSetAssociationMixin<Perfil, PerfilId>;
  createPerfilPerfil!: Sequelize.BelongsToCreateAssociationMixin<Perfil>;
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
  // Usuario hasOne Asesor via id
  asesor!: Asesor;
  getAsesor!: Sequelize.HasOneGetAssociationMixin<Asesor>;
  setAsesor!: Sequelize.HasOneSetAssociationMixin<Asesor, AsesorId>;
  createAsesor!: Sequelize.HasOneCreateAssociationMixin<Asesor>;
  // Usuario hasMany Asesor via usuarioModificacionId
  usuarioModificacionAsesors!: Asesor[];
  getUsuarioModificacionAsesors!: Sequelize.HasManyGetAssociationsMixin<Asesor>;
  setUsuarioModificacionAsesors!: Sequelize.HasManySetAssociationsMixin<Asesor, AsesorId>;
  addUsuarioModificacionAsesor!: Sequelize.HasManyAddAssociationMixin<Asesor, AsesorId>;
  addUsuarioModificacionAsesors!: Sequelize.HasManyAddAssociationsMixin<Asesor, AsesorId>;
  createUsuarioModificacionAsesor!: Sequelize.HasManyCreateAssociationMixin<Asesor>;
  removeUsuarioModificacionAsesor!: Sequelize.HasManyRemoveAssociationMixin<Asesor, AsesorId>;
  removeUsuarioModificacionAsesors!: Sequelize.HasManyRemoveAssociationsMixin<Asesor, AsesorId>;
  hasUsuarioModificacionAsesor!: Sequelize.HasManyHasAssociationMixin<Asesor, AsesorId>;
  hasUsuarioModificacionAsesors!: Sequelize.HasManyHasAssociationsMixin<Asesor, AsesorId>;
  countUsuarioModificacionAsesors!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Asesor via usuarioRegistroId
  usuarioRegistroAsesors!: Asesor[];
  getUsuarioRegistroAsesors!: Sequelize.HasManyGetAssociationsMixin<Asesor>;
  setUsuarioRegistroAsesors!: Sequelize.HasManySetAssociationsMixin<Asesor, AsesorId>;
  addUsuarioRegistroAsesor!: Sequelize.HasManyAddAssociationMixin<Asesor, AsesorId>;
  addUsuarioRegistroAsesors!: Sequelize.HasManyAddAssociationsMixin<Asesor, AsesorId>;
  createUsuarioRegistroAsesor!: Sequelize.HasManyCreateAssociationMixin<Asesor>;
  removeUsuarioRegistroAsesor!: Sequelize.HasManyRemoveAssociationMixin<Asesor, AsesorId>;
  removeUsuarioRegistroAsesors!: Sequelize.HasManyRemoveAssociationsMixin<Asesor, AsesorId>;
  hasUsuarioRegistroAsesor!: Sequelize.HasManyHasAssociationMixin<Asesor, AsesorId>;
  hasUsuarioRegistroAsesors!: Sequelize.HasManyHasAssociationsMixin<Asesor, AsesorId>;
  countUsuarioRegistroAsesors!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Aula via usuarioModificacionId
  aulas!: Aula[];
  getAulas!: Sequelize.HasManyGetAssociationsMixin<Aula>;
  setAulas!: Sequelize.HasManySetAssociationsMixin<Aula, AulaId>;
  addAula!: Sequelize.HasManyAddAssociationMixin<Aula, AulaId>;
  addAulas!: Sequelize.HasManyAddAssociationsMixin<Aula, AulaId>;
  createAula!: Sequelize.HasManyCreateAssociationMixin<Aula>;
  removeAula!: Sequelize.HasManyRemoveAssociationMixin<Aula, AulaId>;
  removeAulas!: Sequelize.HasManyRemoveAssociationsMixin<Aula, AulaId>;
  hasAula!: Sequelize.HasManyHasAssociationMixin<Aula, AulaId>;
  hasAulas!: Sequelize.HasManyHasAssociationsMixin<Aula, AulaId>;
  countAulas!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany Aula via usuarioRegistroId
  usuarioRegistroAulas!: Aula[];
  getUsuarioRegistroAulas!: Sequelize.HasManyGetAssociationsMixin<Aula>;
  setUsuarioRegistroAulas!: Sequelize.HasManySetAssociationsMixin<Aula, AulaId>;
  addUsuarioRegistroAula!: Sequelize.HasManyAddAssociationMixin<Aula, AulaId>;
  addUsuarioRegistroAulas!: Sequelize.HasManyAddAssociationsMixin<Aula, AulaId>;
  createUsuarioRegistroAula!: Sequelize.HasManyCreateAssociationMixin<Aula>;
  removeUsuarioRegistroAula!: Sequelize.HasManyRemoveAssociationMixin<Aula, AulaId>;
  removeUsuarioRegistroAulas!: Sequelize.HasManyRemoveAssociationsMixin<Aula, AulaId>;
  hasUsuarioRegistroAula!: Sequelize.HasManyHasAssociationMixin<Aula, AulaId>;
  hasUsuarioRegistroAulas!: Sequelize.HasManyHasAssociationsMixin<Aula, AulaId>;
  countUsuarioRegistroAulas!: Sequelize.HasManyCountAssociationsMixin;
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
  // Usuario hasMany GrupoAcademico via usuarioModificacionId
  grupoAcademicos!: GrupoAcademico[];
  getGrupoAcademicos!: Sequelize.HasManyGetAssociationsMixin<GrupoAcademico>;
  setGrupoAcademicos!: Sequelize.HasManySetAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  addGrupoAcademico!: Sequelize.HasManyAddAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  addGrupoAcademicos!: Sequelize.HasManyAddAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  createGrupoAcademico!: Sequelize.HasManyCreateAssociationMixin<GrupoAcademico>;
  removeGrupoAcademico!: Sequelize.HasManyRemoveAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  removeGrupoAcademicos!: Sequelize.HasManyRemoveAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  hasGrupoAcademico!: Sequelize.HasManyHasAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  hasGrupoAcademicos!: Sequelize.HasManyHasAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  countGrupoAcademicos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany GrupoAcademico via usuarioRegistroId
  usuarioRegistroGrupoAcademicos!: GrupoAcademico[];
  getUsuarioRegistroGrupoAcademicos!: Sequelize.HasManyGetAssociationsMixin<GrupoAcademico>;
  setUsuarioRegistroGrupoAcademicos!: Sequelize.HasManySetAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  addUsuarioRegistroGrupoAcademico!: Sequelize.HasManyAddAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  addUsuarioRegistroGrupoAcademicos!: Sequelize.HasManyAddAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  createUsuarioRegistroGrupoAcademico!: Sequelize.HasManyCreateAssociationMixin<GrupoAcademico>;
  removeUsuarioRegistroGrupoAcademico!: Sequelize.HasManyRemoveAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  removeUsuarioRegistroGrupoAcademicos!: Sequelize.HasManyRemoveAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  hasUsuarioRegistroGrupoAcademico!: Sequelize.HasManyHasAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  hasUsuarioRegistroGrupoAcademicos!: Sequelize.HasManyHasAssociationsMixin<GrupoAcademico, GrupoAcademicoId>;
  countUsuarioRegistroGrupoAcademicos!: Sequelize.HasManyCountAssociationsMixin;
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
  // Usuario hasMany MateriaAsesorada via usuarioModificacionId
  materiaAsesoradas!: MateriaAsesorada[];
  getMateriaAsesoradas!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesorada>;
  setMateriaAsesoradas!: Sequelize.HasManySetAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  addMateriaAsesorada!: Sequelize.HasManyAddAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  addMateriaAsesoradas!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  createMateriaAsesorada!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesorada>;
  removeMateriaAsesorada!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  removeMateriaAsesoradas!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  hasMateriaAsesorada!: Sequelize.HasManyHasAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  hasMateriaAsesoradas!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  countMateriaAsesoradas!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaAsesorada via usuarioRegistroId
  usuarioRegistroMateriaAsesoradas!: MateriaAsesorada[];
  getUsuarioRegistroMateriaAsesoradas!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesorada>;
  setUsuarioRegistroMateriaAsesoradas!: Sequelize.HasManySetAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  addUsuarioRegistroMateriaAsesorada!: Sequelize.HasManyAddAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  addUsuarioRegistroMateriaAsesoradas!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  createUsuarioRegistroMateriaAsesorada!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesorada>;
  removeUsuarioRegistroMateriaAsesorada!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  removeUsuarioRegistroMateriaAsesoradas!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  hasUsuarioRegistroMateriaAsesorada!: Sequelize.HasManyHasAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  hasUsuarioRegistroMateriaAsesoradas!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  countUsuarioRegistroMateriaAsesoradas!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaMaestro via usuarioModificacionId
  materiaMaestros!: MateriaMaestro[];
  getMateriaMaestros!: Sequelize.HasManyGetAssociationsMixin<MateriaMaestro>;
  setMateriaMaestros!: Sequelize.HasManySetAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  addMateriaMaestro!: Sequelize.HasManyAddAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  addMateriaMaestros!: Sequelize.HasManyAddAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  createMateriaMaestro!: Sequelize.HasManyCreateAssociationMixin<MateriaMaestro>;
  removeMateriaMaestro!: Sequelize.HasManyRemoveAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  removeMateriaMaestros!: Sequelize.HasManyRemoveAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  hasMateriaMaestro!: Sequelize.HasManyHasAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  hasMateriaMaestros!: Sequelize.HasManyHasAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  countMateriaMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany MateriaMaestro via usuarioRegistroId
  usuarioRegistroMateriaMaestros!: MateriaMaestro[];
  getUsuarioRegistroMateriaMaestros!: Sequelize.HasManyGetAssociationsMixin<MateriaMaestro>;
  setUsuarioRegistroMateriaMaestros!: Sequelize.HasManySetAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  addUsuarioRegistroMateriaMaestro!: Sequelize.HasManyAddAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  addUsuarioRegistroMateriaMaestros!: Sequelize.HasManyAddAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  createUsuarioRegistroMateriaMaestro!: Sequelize.HasManyCreateAssociationMixin<MateriaMaestro>;
  removeUsuarioRegistroMateriaMaestro!: Sequelize.HasManyRemoveAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  removeUsuarioRegistroMateriaMaestros!: Sequelize.HasManyRemoveAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  hasUsuarioRegistroMateriaMaestro!: Sequelize.HasManyHasAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  hasUsuarioRegistroMateriaMaestros!: Sequelize.HasManyHasAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  countUsuarioRegistroMateriaMaestros!: Sequelize.HasManyCountAssociationsMixin;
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
  createPerfil!: Sequelize.HasManyCreateAssociationMixin<Perfil>;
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
  // Usuario hasOne Tutor via id
  tutor!: Tutor;
  getTutor!: Sequelize.HasOneGetAssociationMixin<Tutor>;
  setTutor!: Sequelize.HasOneSetAssociationMixin<Tutor, TutorId>;
  createTutor!: Sequelize.HasOneCreateAssociationMixin<Tutor>;
  // Usuario hasMany Tutor via usuarioModificacionId
  usuarioModificacionTutors!: Tutor[];
  getUsuarioModificacionTutors!: Sequelize.HasManyGetAssociationsMixin<Tutor>;
  setUsuarioModificacionTutors!: Sequelize.HasManySetAssociationsMixin<Tutor, TutorId>;
  addUsuarioModificacionTutor!: Sequelize.HasManyAddAssociationMixin<Tutor, TutorId>;
  addUsuarioModificacionTutors!: Sequelize.HasManyAddAssociationsMixin<Tutor, TutorId>;
  createUsuarioModificacionTutor!: Sequelize.HasManyCreateAssociationMixin<Tutor>;
  removeUsuarioModificacionTutor!: Sequelize.HasManyRemoveAssociationMixin<Tutor, TutorId>;
  removeUsuarioModificacionTutors!: Sequelize.HasManyRemoveAssociationsMixin<Tutor, TutorId>;
  hasUsuarioModificacionTutor!: Sequelize.HasManyHasAssociationMixin<Tutor, TutorId>;
  hasUsuarioModificacionTutors!: Sequelize.HasManyHasAssociationsMixin<Tutor, TutorId>;
  countUsuarioModificacionTutors!: Sequelize.HasManyCountAssociationsMixin;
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
  // Usuario hasMany TutorGrupo via usuarioModificacionId
  tutorGrupos!: TutorGrupo[];
  getTutorGrupos!: Sequelize.HasManyGetAssociationsMixin<TutorGrupo>;
  setTutorGrupos!: Sequelize.HasManySetAssociationsMixin<TutorGrupo, TutorGrupoId>;
  addTutorGrupo!: Sequelize.HasManyAddAssociationMixin<TutorGrupo, TutorGrupoId>;
  addTutorGrupos!: Sequelize.HasManyAddAssociationsMixin<TutorGrupo, TutorGrupoId>;
  createTutorGrupo!: Sequelize.HasManyCreateAssociationMixin<TutorGrupo>;
  removeTutorGrupo!: Sequelize.HasManyRemoveAssociationMixin<TutorGrupo, TutorGrupoId>;
  removeTutorGrupos!: Sequelize.HasManyRemoveAssociationsMixin<TutorGrupo, TutorGrupoId>;
  hasTutorGrupo!: Sequelize.HasManyHasAssociationMixin<TutorGrupo, TutorGrupoId>;
  hasTutorGrupos!: Sequelize.HasManyHasAssociationsMixin<TutorGrupo, TutorGrupoId>;
  countTutorGrupos!: Sequelize.HasManyCountAssociationsMixin;
  // Usuario hasMany TutorGrupo via usuarioRegistroId
  usuarioRegistroTutorGrupos!: TutorGrupo[];
  getUsuarioRegistroTutorGrupos!: Sequelize.HasManyGetAssociationsMixin<TutorGrupo>;
  setUsuarioRegistroTutorGrupos!: Sequelize.HasManySetAssociationsMixin<TutorGrupo, TutorGrupoId>;
  addUsuarioRegistroTutorGrupo!: Sequelize.HasManyAddAssociationMixin<TutorGrupo, TutorGrupoId>;
  addUsuarioRegistroTutorGrupos!: Sequelize.HasManyAddAssociationsMixin<TutorGrupo, TutorGrupoId>;
  createUsuarioRegistroTutorGrupo!: Sequelize.HasManyCreateAssociationMixin<TutorGrupo>;
  removeUsuarioRegistroTutorGrupo!: Sequelize.HasManyRemoveAssociationMixin<TutorGrupo, TutorGrupoId>;
  removeUsuarioRegistroTutorGrupos!: Sequelize.HasManyRemoveAssociationsMixin<TutorGrupo, TutorGrupoId>;
  hasUsuarioRegistroTutorGrupo!: Sequelize.HasManyHasAssociationMixin<TutorGrupo, TutorGrupoId>;
  hasUsuarioRegistroTutorGrupos!: Sequelize.HasManyHasAssociationsMixin<TutorGrupo, TutorGrupoId>;
  countUsuarioRegistroTutorGrupos!: Sequelize.HasManyCountAssociationsMixin;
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
      allowNull: false,
      unique: "usuario_username_key"
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    perfilId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'perfil',
        key: 'id'
      },
      field: 'perfil_id'
    },
    fotoUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'foto_url'
    },
    habilitado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    borradoLogico: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'borrado_logico'
    },
    usuarioRegistroId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1,
      references: {
        model: 'usuario',
        key: 'id'
      },
      field: 'usuario_registro_id'
    },
    usuarioModificacionId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'usuario',
        key: 'id'
      },
      field: 'usuario_modificacion_id'
    },
    fechaRegistro: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      field: 'fecha_registro'
    },
    fechaModificacion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'fecha_modificacion'
    }
  }, {
    sequelize,
    tableName: 'usuario',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "usuario_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "usuario_username_key",
        unique: true,
        fields: [
          { name: "username" },
        ]
      },
    ]
  });
  }
}
