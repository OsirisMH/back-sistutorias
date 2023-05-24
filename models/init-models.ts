import type { Sequelize } from "sequelize";
import { Alumno as _Alumno } from "./Alumno";
import type { AlumnoAttributes, AlumnoCreationAttributes } from "./Alumno";
import { AsesorAlumno as _AsesorAlumno } from "./AsesorAlumno";
import type { AsesorAlumnoAttributes, AsesorAlumnoCreationAttributes } from "./AsesorAlumno";
import { AsesorMaestro as _AsesorMaestro } from "./AsesorMaestro";
import type { AsesorMaestroAttributes, AsesorMaestroCreationAttributes } from "./AsesorMaestro";
import { Calificacion as _Calificacion } from "./Calificacion";
import type { CalificacionAttributes, CalificacionCreationAttributes } from "./Calificacion";
import { Carrera as _Carrera } from "./Carrera";
import type { CarreraAttributes, CarreraCreationAttributes } from "./Carrera";
import { DetalleAlumno as _DetalleAlumno } from "./DetalleAlumno";
import type { DetalleAlumnoAttributes, DetalleAlumnoCreationAttributes } from "./DetalleAlumno";
import { Grupo as _Grupo } from "./Grupo";
import type { GrupoAttributes, GrupoCreationAttributes } from "./Grupo";
import { Maestro as _Maestro } from "./Maestro";
import type { MaestroAttributes, MaestroCreationAttributes } from "./Maestro";
import { Materia as _Materia } from "./Materia";
import type { MateriaAttributes, MateriaCreationAttributes } from "./Materia";
import { MateriaAsesoradaAlumno as _MateriaAsesoradaAlumno } from "./MateriaAsesoradaAlumno";
import type { MateriaAsesoradaAlumnoAttributes, MateriaAsesoradaAlumnoCreationAttributes } from "./MateriaAsesoradaAlumno";
import { MateriaAsesoradaMaestro as _MateriaAsesoradaMaestro } from "./MateriaAsesoradaMaestro";
import type { MateriaAsesoradaMaestroAttributes, MateriaAsesoradaMaestroCreationAttributes } from "./MateriaAsesoradaMaestro";
import { ModuloSistema as _ModuloSistema } from "./ModuloSistema";
import type { ModuloSistemaAttributes, ModuloSistemaCreationAttributes } from "./ModuloSistema";
import { Perfil as _Perfil } from "./Perfil";
import type { PerfilAttributes, PerfilCreationAttributes } from "./Perfil";
import { PermisoModulo as _PermisoModulo } from "./PermisoModulo";
import type { PermisoModuloAttributes, PermisoModuloCreationAttributes } from "./PermisoModulo";
import { Tutor as _Tutor } from "./Tutor";
import type { TutorAttributes, TutorCreationAttributes } from "./Tutor";
import { Usuario as _Usuario } from "./Usuario";
import type { UsuarioAttributes, UsuarioCreationAttributes } from "./Usuario";

export {
  _Alumno as Alumno,
  _AsesorAlumno as AsesorAlumno,
  _AsesorMaestro as AsesorMaestro,
  _Calificacion as Calificacion,
  _Carrera as Carrera,
  _DetalleAlumno as DetalleAlumno,
  _Grupo as Grupo,
  _Maestro as Maestro,
  _Materia as Materia,
  _MateriaAsesoradaAlumno as MateriaAsesoradaAlumno,
  _MateriaAsesoradaMaestro as MateriaAsesoradaMaestro,
  _ModuloSistema as ModuloSistema,
  _Perfil as Perfil,
  _PermisoModulo as PermisoModulo,
  _Tutor as Tutor,
  _Usuario as Usuario,
};

export type {
  AlumnoAttributes,
  AlumnoCreationAttributes,
  AsesorAlumnoAttributes,
  AsesorAlumnoCreationAttributes,
  AsesorMaestroAttributes,
  AsesorMaestroCreationAttributes,
  CalificacionAttributes,
  CalificacionCreationAttributes,
  CarreraAttributes,
  CarreraCreationAttributes,
  DetalleAlumnoAttributes,
  DetalleAlumnoCreationAttributes,
  GrupoAttributes,
  GrupoCreationAttributes,
  MaestroAttributes,
  MaestroCreationAttributes,
  MateriaAttributes,
  MateriaCreationAttributes,
  MateriaAsesoradaAlumnoAttributes,
  MateriaAsesoradaAlumnoCreationAttributes,
  MateriaAsesoradaMaestroAttributes,
  MateriaAsesoradaMaestroCreationAttributes,
  ModuloSistemaAttributes,
  ModuloSistemaCreationAttributes,
  PerfilAttributes,
  PerfilCreationAttributes,
  PermisoModuloAttributes,
  PermisoModuloCreationAttributes,
  TutorAttributes,
  TutorCreationAttributes,
  UsuarioAttributes,
  UsuarioCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const Alumno = _Alumno.initModel(sequelize);
  const AsesorAlumno = _AsesorAlumno.initModel(sequelize);
  const AsesorMaestro = _AsesorMaestro.initModel(sequelize);
  const Calificacion = _Calificacion.initModel(sequelize);
  const Carrera = _Carrera.initModel(sequelize);
  const DetalleAlumno = _DetalleAlumno.initModel(sequelize);
  const Grupo = _Grupo.initModel(sequelize);
  const Maestro = _Maestro.initModel(sequelize);
  const Materia = _Materia.initModel(sequelize);
  const MateriaAsesoradaAlumno = _MateriaAsesoradaAlumno.initModel(sequelize);
  const MateriaAsesoradaMaestro = _MateriaAsesoradaMaestro.initModel(sequelize);
  const ModuloSistema = _ModuloSistema.initModel(sequelize);
  const Perfil = _Perfil.initModel(sequelize);
  const PermisoModulo = _PermisoModulo.initModel(sequelize);
  const Tutor = _Tutor.initModel(sequelize);
  const Usuario = _Usuario.initModel(sequelize);

  ModuloSistema.belongsToMany(Perfil, { as: 'perfilIdPerfils', through: PermisoModulo, foreignKey: "moduloSistemaId", otherKey: "perfilId" });
  Perfil.belongsToMany(ModuloSistema, { as: 'moduloSistemaIdModuloSistemas', through: PermisoModulo, foreignKey: "perfilId", otherKey: "moduloSistemaId" });
  AsesorAlumno.belongsTo(Alumno, { as: "alumno", foreignKey: "alumnoId"});
  Alumno.hasMany(AsesorAlumno, { as: "asesorAlumnos", foreignKey: "alumnoId"});
  AsesorMaestro.belongsTo(Alumno, { as: "maestro", foreignKey: "maestroId"});
  Alumno.hasMany(AsesorMaestro, { as: "asesorMaestros", foreignKey: "maestroId"});
  Calificacion.belongsTo(Alumno, { as: "alumno", foreignKey: "alumnoId"});
  Alumno.hasMany(Calificacion, { as: "calificacions", foreignKey: "alumnoId"});
  DetalleAlumno.belongsTo(Alumno, { as: "alumno", foreignKey: "alumnoId"});
  Alumno.hasMany(DetalleAlumno, { as: "detalleAlumnos", foreignKey: "alumnoId"});
  Usuario.belongsTo(Alumno, { as: "alumnoAsesor", foreignKey: "alumnoAsesorId"});
  Alumno.hasMany(Usuario, { as: "usuarios", foreignKey: "alumnoAsesorId"});
  MateriaAsesoradaAlumno.belongsTo(AsesorAlumno, { as: "alumnoAsesor", foreignKey: "alumnoAsesorId"});
  AsesorAlumno.hasMany(MateriaAsesoradaAlumno, { as: "materiaAsesoradaAlumnos", foreignKey: "alumnoAsesorId"});
  MateriaAsesoradaMaestro.belongsTo(AsesorMaestro, { as: "maestroAsesor", foreignKey: "maestroAsesorId"});
  AsesorMaestro.hasMany(MateriaAsesoradaMaestro, { as: "materiaAsesoradaMaestros", foreignKey: "maestroAsesorId"});
  Alumno.belongsTo(Carrera, { as: "carrera", foreignKey: "carreraId"});
  Carrera.hasMany(Alumno, { as: "alumnos", foreignKey: "carreraId"});
  Grupo.belongsTo(Carrera, { as: "carrera", foreignKey: "carreraId"});
  Carrera.hasMany(Grupo, { as: "grupos", foreignKey: "carreraId"});
  Materia.belongsTo(Carrera, { as: "carrera", foreignKey: "carreraId"});
  Carrera.hasMany(Materia, { as: "materia", foreignKey: "carreraId"});
  Tutor.belongsTo(Grupo, { as: "grupo", foreignKey: "grupoId"});
  Grupo.hasMany(Tutor, { as: "tutors", foreignKey: "grupoId"});
  Tutor.belongsTo(Maestro, { as: "maestro", foreignKey: "maestroId"});
  Maestro.hasMany(Tutor, { as: "tutors", foreignKey: "maestroId"});
  Usuario.belongsTo(Maestro, { as: "maestroAsesor", foreignKey: "maestroAsesorId"});
  Maestro.hasMany(Usuario, { as: "usuarios", foreignKey: "maestroAsesorId"});
  Calificacion.belongsTo(Materia, { as: "materium", foreignKey: "materiaId"});
  Materia.hasMany(Calificacion, { as: "calificacions", foreignKey: "materiaId"});
  MateriaAsesoradaAlumno.belongsTo(Materia, { as: "materium", foreignKey: "materiaId"});
  Materia.hasMany(MateriaAsesoradaAlumno, { as: "materiaAsesoradaAlumnos", foreignKey: "materiaId"});
  MateriaAsesoradaMaestro.belongsTo(Materia, { as: "materium", foreignKey: "materiaId"});
  Materia.hasMany(MateriaAsesoradaMaestro, { as: "materiaAsesoradaMaestros", foreignKey: "materiaId"});
  PermisoModulo.belongsTo(ModuloSistema, { as: "moduloSistema", foreignKey: "moduloSistemaId"});
  ModuloSistema.hasMany(PermisoModulo, { as: "permisoModulos", foreignKey: "moduloSistemaId"});
  PermisoModulo.belongsTo(Perfil, { as: "perfil", foreignKey: "perfilId"});
  Perfil.hasMany(PermisoModulo, { as: "permisoModulos", foreignKey: "perfilId"});
  Usuario.belongsTo(Perfil, { as: "perfil", foreignKey: "perfilId"});
  Perfil.hasMany(Usuario, { as: "usuarios", foreignKey: "perfilId"});
  Alumno.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Alumno, { as: "alumnos", foreignKey: "usuarioModificacionId"});
  Alumno.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Alumno, { as: "usuarioRegistroAlumnos", foreignKey: "usuarioRegistroId"});
  AsesorAlumno.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(AsesorAlumno, { as: "asesorAlumnos", foreignKey: "usuarioModificacionId"});
  AsesorAlumno.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(AsesorAlumno, { as: "usuarioRegistroAsesorAlumnos", foreignKey: "usuarioRegistroId"});
  AsesorMaestro.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(AsesorMaestro, { as: "asesorMaestros", foreignKey: "usuarioModificacionId"});
  AsesorMaestro.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(AsesorMaestro, { as: "usuarioRegistroAsesorMaestros", foreignKey: "usuarioRegistroId"});
  Calificacion.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Calificacion, { as: "calificacions", foreignKey: "usuarioModificacionId"});
  Calificacion.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Calificacion, { as: "usuarioRegistroCalificacions", foreignKey: "usuarioRegistroId"});
  Carrera.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Carrera, { as: "carreras", foreignKey: "usuarioModificacionId"});
  Carrera.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Carrera, { as: "usuarioRegistroCarreras", foreignKey: "usuarioRegistroId"});
  DetalleAlumno.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(DetalleAlumno, { as: "detalleAlumnos", foreignKey: "usuarioModificacionId"});
  DetalleAlumno.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(DetalleAlumno, { as: "usuarioRegistroDetalleAlumnos", foreignKey: "usuarioRegistroId"});
  Grupo.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Grupo, { as: "grupos", foreignKey: "usuarioModificacionId"});
  Grupo.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Grupo, { as: "usuarioRegistroGrupos", foreignKey: "usuarioRegistroId"});
  Maestro.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Maestro, { as: "maestros", foreignKey: "usuarioModificacionId"});
  Maestro.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Maestro, { as: "usuarioRegistroMaestros", foreignKey: "usuarioRegistroId"});
  Materia.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Materia, { as: "materia", foreignKey: "usuarioModificacionId"});
  Materia.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Materia, { as: "usuarioRegistroMateria", foreignKey: "usuarioRegistroId"});
  MateriaAsesoradaAlumno.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(MateriaAsesoradaAlumno, { as: "materiaAsesoradaAlumnos", foreignKey: "usuarioModificacionId"});
  MateriaAsesoradaAlumno.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(MateriaAsesoradaAlumno, { as: "usuarioRegistroMateriaAsesoradaAlumnos", foreignKey: "usuarioRegistroId"});
  MateriaAsesoradaMaestro.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(MateriaAsesoradaMaestro, { as: "materiaAsesoradaMaestros", foreignKey: "usuarioModificacionId"});
  MateriaAsesoradaMaestro.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(MateriaAsesoradaMaestro, { as: "usuarioRegistroMateriaAsesoradaMaestros", foreignKey: "usuarioRegistroId"});
  ModuloSistema.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(ModuloSistema, { as: "moduloSistemas", foreignKey: "usuarioModificacionId"});
  ModuloSistema.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(ModuloSistema, { as: "usuarioRegistroModuloSistemas", foreignKey: "usuarioRegistroId"});
  Perfil.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Perfil, { as: "perfils", foreignKey: "usuarioModificacionId"});
  Perfil.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Perfil, { as: "usuarioRegistroPerfils", foreignKey: "usuarioRegistroId"});
  PermisoModulo.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(PermisoModulo, { as: "permisoModulos", foreignKey: "usuarioModificacionId"});
  PermisoModulo.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(PermisoModulo, { as: "usuarioRegistroPermisoModulos", foreignKey: "usuarioRegistroId"});
  Tutor.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Tutor, { as: "tutors", foreignKey: "usuarioModificacionId"});
  Tutor.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Tutor, { as: "usuarioRegistroTutors", foreignKey: "usuarioRegistroId"});
  Usuario.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Usuario, { as: "usuarios", foreignKey: "usuarioModificacionId"});
  Usuario.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Usuario, { as: "usuarioRegistroUsuarios", foreignKey: "usuarioRegistroId"});

  return {
    Alumno: Alumno,
    AsesorAlumno: AsesorAlumno,
    AsesorMaestro: AsesorMaestro,
    Calificacion: Calificacion,
    Carrera: Carrera,
    DetalleAlumno: DetalleAlumno,
    Grupo: Grupo,
    Maestro: Maestro,
    Materia: Materia,
    MateriaAsesoradaAlumno: MateriaAsesoradaAlumno,
    MateriaAsesoradaMaestro: MateriaAsesoradaMaestro,
    ModuloSistema: ModuloSistema,
    Perfil: Perfil,
    PermisoModulo: PermisoModulo,
    Tutor: Tutor,
    Usuario: Usuario,
  };
}
