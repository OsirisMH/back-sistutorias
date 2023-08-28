import type { Sequelize } from "sequelize";
import { Alumno as _Alumno } from "./Alumno";
import type { AlumnoAttributes, AlumnoCreationAttributes } from "./Alumno";
import { Asesor as _Asesor } from "./Asesor";
import type { AsesorAttributes, AsesorCreationAttributes } from "./Asesor";
import { Aula as _Aula } from "./Aula";
import type { AulaAttributes, AulaCreationAttributes } from "./Aula";
import { Calificacion as _Calificacion } from "./Calificacion";
import type { CalificacionAttributes, CalificacionCreationAttributes } from "./Calificacion";
import { Carrera as _Carrera } from "./Carrera";
import type { CarreraAttributes, CarreraCreationAttributes } from "./Carrera";
import { DetalleAlumno as _DetalleAlumno } from "./DetalleAlumno";
import type { DetalleAlumnoAttributes, DetalleAlumnoCreationAttributes } from "./DetalleAlumno";
import { GrupoAcademico as _GrupoAcademico } from "./GrupoAcademico";
import type { GrupoAcademicoAttributes, GrupoAcademicoCreationAttributes } from "./GrupoAcademico";
import { Maestro as _Maestro } from "./Maestro";
import type { MaestroAttributes, MaestroCreationAttributes } from "./Maestro";
import { Materia as _Materia } from "./Materia";
import type { MateriaAttributes, MateriaCreationAttributes } from "./Materia";
import { MateriaAsesorada as _MateriaAsesorada } from "./MateriaAsesorada";
import type { MateriaAsesoradaAttributes, MateriaAsesoradaCreationAttributes } from "./MateriaAsesorada";
import { MateriaMaestro as _MateriaMaestro } from "./MateriaMaestro";
import type { MateriaMaestroAttributes, MateriaMaestroCreationAttributes } from "./MateriaMaestro";
import { ModuloSistema as _ModuloSistema } from "./ModuloSistema";
import type { ModuloSistemaAttributes, ModuloSistemaCreationAttributes } from "./ModuloSistema";
import { Perfil as _Perfil } from "./Perfil";
import type { PerfilAttributes, PerfilCreationAttributes } from "./Perfil";
import { PermisoModulo as _PermisoModulo } from "./PermisoModulo";
import type { PermisoModuloAttributes, PermisoModuloCreationAttributes } from "./PermisoModulo";
import { Tutor as _Tutor } from "./Tutor";
import type { TutorAttributes, TutorCreationAttributes } from "./Tutor";
import { TutorGrupo as _TutorGrupo } from "./TutorGrupo";
import type { TutorGrupoAttributes, TutorGrupoCreationAttributes } from "./TutorGrupo";
import { Usuario as _Usuario } from "./Usuario";
import type { UsuarioAttributes, UsuarioCreationAttributes } from "./Usuario";

export {
  _Alumno as Alumno,
  _Asesor as Asesor,
  _Aula as Aula,
  _Calificacion as Calificacion,
  _Carrera as Carrera,
  _DetalleAlumno as DetalleAlumno,
  _GrupoAcademico as GrupoAcademico,
  _Maestro as Maestro,
  _Materia as Materia,
  _MateriaAsesorada as MateriaAsesorada,
  _MateriaMaestro as MateriaMaestro,
  _ModuloSistema as ModuloSistema,
  _Perfil as Perfil,
  _PermisoModulo as PermisoModulo,
  _Tutor as Tutor,
  _TutorGrupo as TutorGrupo,
  _Usuario as Usuario,
};

export type {
  AlumnoAttributes,
  AlumnoCreationAttributes,
  AsesorAttributes,
  AsesorCreationAttributes,
  AulaAttributes,
  AulaCreationAttributes,
  CalificacionAttributes,
  CalificacionCreationAttributes,
  CarreraAttributes,
  CarreraCreationAttributes,
  DetalleAlumnoAttributes,
  DetalleAlumnoCreationAttributes,
  GrupoAcademicoAttributes,
  GrupoAcademicoCreationAttributes,
  MaestroAttributes,
  MaestroCreationAttributes,
  MateriaAttributes,
  MateriaCreationAttributes,
  MateriaAsesoradaAttributes,
  MateriaAsesoradaCreationAttributes,
  MateriaMaestroAttributes,
  MateriaMaestroCreationAttributes,
  ModuloSistemaAttributes,
  ModuloSistemaCreationAttributes,
  PerfilAttributes,
  PerfilCreationAttributes,
  PermisoModuloAttributes,
  PermisoModuloCreationAttributes,
  TutorAttributes,
  TutorCreationAttributes,
  TutorGrupoAttributes,
  TutorGrupoCreationAttributes,
  UsuarioAttributes,
  UsuarioCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const Alumno = _Alumno.initModel(sequelize);
  const Asesor = _Asesor.initModel(sequelize);
  const Aula = _Aula.initModel(sequelize);
  const Calificacion = _Calificacion.initModel(sequelize);
  const Carrera = _Carrera.initModel(sequelize);
  const DetalleAlumno = _DetalleAlumno.initModel(sequelize);
  const GrupoAcademico = _GrupoAcademico.initModel(sequelize);
  const Maestro = _Maestro.initModel(sequelize);
  const Materia = _Materia.initModel(sequelize);
  const MateriaAsesorada = _MateriaAsesorada.initModel(sequelize);
  const MateriaMaestro = _MateriaMaestro.initModel(sequelize);
  const ModuloSistema = _ModuloSistema.initModel(sequelize);
  const Perfil = _Perfil.initModel(sequelize);
  const PermisoModulo = _PermisoModulo.initModel(sequelize);
  const Tutor = _Tutor.initModel(sequelize);
  const TutorGrupo = _TutorGrupo.initModel(sequelize);
  const Usuario = _Usuario.initModel(sequelize);

  ModuloSistema.belongsToMany(Perfil, { as: 'perfilIdPerfils', through: PermisoModulo, foreignKey: "moduloSistemaId", otherKey: "perfilId" });
  Perfil.belongsToMany(ModuloSistema, { as: 'moduloSistemaIdModuloSistemas', through: PermisoModulo, foreignKey: "perfilId", otherKey: "moduloSistemaId" });
  Asesor.belongsTo(Alumno, { as: "alumno", foreignKey: "alumnoId"});
  Alumno.hasOne(Asesor, { as: "asesor", foreignKey: "alumnoId"});
  Calificacion.belongsTo(Alumno, { as: "alumno", foreignKey: "alumnoId"});
  Alumno.hasMany(Calificacion, { as: "calificacions", foreignKey: "alumnoId"});
  DetalleAlumno.belongsTo(Alumno, { as: "alumno", foreignKey: "alumnoId"});
  Alumno.hasOne(DetalleAlumno, { as: "detalleAlumno", foreignKey: "alumnoId"});
  MateriaAsesorada.belongsTo(Asesor, { as: "asesor", foreignKey: "asesorId"});
  Asesor.hasMany(MateriaAsesorada, { as: "materiaAsesoradas", foreignKey: "asesorId"});
  GrupoAcademico.belongsTo(Aula, { as: "aula", foreignKey: "aulaId"});
  Aula.hasMany(GrupoAcademico, { as: "grupoAcademicos", foreignKey: "aulaId"});
  Alumno.belongsTo(Carrera, { as: "carrera", foreignKey: "carreraId"});
  Carrera.hasMany(Alumno, { as: "alumnos", foreignKey: "carreraId"});
  GrupoAcademico.belongsTo(Carrera, { as: "carrera", foreignKey: "carreraId"});
  Carrera.hasMany(GrupoAcademico, { as: "grupoAcademicos", foreignKey: "carreraId"});
  Materia.belongsTo(Carrera, { as: "carrera", foreignKey: "carreraId"});
  Carrera.hasMany(Materia, { as: "materia", foreignKey: "carreraId"});
  Alumno.belongsTo(GrupoAcademico, { as: "grupoAcademico", foreignKey: "grupoAcademicoId"});
  GrupoAcademico.hasMany(Alumno, { as: "alumnos", foreignKey: "grupoAcademicoId"});
  MateriaMaestro.belongsTo(GrupoAcademico, { as: "grupoAcademico", foreignKey: "grupoAcademicoId"});
  GrupoAcademico.hasMany(MateriaMaestro, { as: "materiaMaestros", foreignKey: "grupoAcademicoId"});
  TutorGrupo.belongsTo(GrupoAcademico, { as: "grupoAcademico", foreignKey: "grupoAcademicoId"});
  GrupoAcademico.hasOne(TutorGrupo, { as: "tutorGrupo", foreignKey: "grupoAcademicoId"});
  Calificacion.belongsTo(Maestro, { as: "maestro", foreignKey: "maestroId"});
  Maestro.hasMany(Calificacion, { as: "calificacions", foreignKey: "maestroId"});
  MateriaMaestro.belongsTo(Maestro, { as: "maestro", foreignKey: "maestroId"});
  Maestro.hasMany(MateriaMaestro, { as: "materiaMaestros", foreignKey: "maestroId"});
  Tutor.belongsTo(Maestro, { as: "maestro", foreignKey: "maestroId"});
  Maestro.hasOne(Tutor, { as: "tutor", foreignKey: "maestroId"});
  Calificacion.belongsTo(Materia, { as: "materium", foreignKey: "materiaId"});
  Materia.hasMany(Calificacion, { as: "calificacions", foreignKey: "materiaId"});
  MateriaAsesorada.belongsTo(Materia, { as: "materium", foreignKey: "materiaId"});
  Materia.hasMany(MateriaAsesorada, { as: "materiaAsesoradas", foreignKey: "materiaId"});
  MateriaMaestro.belongsTo(Materia, { as: "materium", foreignKey: "materiaId"});
  Materia.hasMany(MateriaMaestro, { as: "materiaMaestros", foreignKey: "materiaId"});
  ModuloSistema.belongsTo(ModuloSistema, { as: "moduloPadre", foreignKey: "moduloPadreId"});
  ModuloSistema.hasMany(ModuloSistema, { as: "moduloSistemas", foreignKey: "moduloPadreId"});
  PermisoModulo.belongsTo(ModuloSistema, { as: "moduloSistema", foreignKey: "moduloSistemaId"});
  ModuloSistema.hasMany(PermisoModulo, { as: "permisoModulos", foreignKey: "moduloSistemaId"});
  PermisoModulo.belongsTo(Perfil, { as: "perfil", foreignKey: "perfilId"});
  Perfil.hasMany(PermisoModulo, { as: "permisoModulos", foreignKey: "perfilId"});
  Usuario.belongsTo(Perfil, { as: "perfil", foreignKey: "perfilId"});
  Perfil.hasMany(Usuario, { as: "usuarios", foreignKey: "perfilId"});
  TutorGrupo.belongsTo(Tutor, { as: "tutor", foreignKey: "tutorId"});
  Tutor.hasMany(TutorGrupo, { as: "tutorGrupos", foreignKey: "tutorId"});
  Alumno.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Alumno, { as: "alumnos", foreignKey: "usuarioModificacionId"});
  Alumno.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Alumno, { as: "usuarioRegistroAlumnos", foreignKey: "usuarioRegistroId"});
  Asesor.belongsTo(Usuario, { as: "idUsuario", foreignKey: "id"});
  Usuario.hasOne(Asesor, { as: "asesor", foreignKey: "id"});
  Asesor.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Asesor, { as: "usuarioModificacionAsesors", foreignKey: "usuarioModificacionId"});
  Asesor.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Asesor, { as: "usuarioRegistroAsesors", foreignKey: "usuarioRegistroId"});
  Aula.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Aula, { as: "aulas", foreignKey: "usuarioModificacionId"});
  Aula.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Aula, { as: "usuarioRegistroAulas", foreignKey: "usuarioRegistroId"});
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
  GrupoAcademico.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(GrupoAcademico, { as: "grupoAcademicos", foreignKey: "usuarioModificacionId"});
  GrupoAcademico.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(GrupoAcademico, { as: "usuarioRegistroGrupoAcademicos", foreignKey: "usuarioRegistroId"});
  Maestro.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Maestro, { as: "maestros", foreignKey: "usuarioModificacionId"});
  Maestro.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Maestro, { as: "usuarioRegistroMaestros", foreignKey: "usuarioRegistroId"});
  Materia.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Materia, { as: "materia", foreignKey: "usuarioModificacionId"});
  Materia.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Materia, { as: "usuarioRegistroMateria", foreignKey: "usuarioRegistroId"});
  MateriaAsesorada.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(MateriaAsesorada, { as: "materiaAsesoradas", foreignKey: "usuarioModificacionId"});
  MateriaAsesorada.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(MateriaAsesorada, { as: "usuarioRegistroMateriaAsesoradas", foreignKey: "usuarioRegistroId"});
  MateriaMaestro.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(MateriaMaestro, { as: "materiaMaestros", foreignKey: "usuarioModificacionId"});
  MateriaMaestro.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(MateriaMaestro, { as: "usuarioRegistroMateriaMaestros", foreignKey: "usuarioRegistroId"});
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
  Tutor.belongsTo(Usuario, { as: "idUsuario", foreignKey: "id"});
  Usuario.hasOne(Tutor, { as: "tutor", foreignKey: "id"});
  Tutor.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Tutor, { as: "usuarioModificacionTutors", foreignKey: "usuarioModificacionId"});
  Tutor.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Tutor, { as: "usuarioRegistroTutors", foreignKey: "usuarioRegistroId"});
  TutorGrupo.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(TutorGrupo, { as: "tutorGrupos", foreignKey: "usuarioModificacionId"});
  TutorGrupo.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(TutorGrupo, { as: "usuarioRegistroTutorGrupos", foreignKey: "usuarioRegistroId"});
  Usuario.belongsTo(Usuario, { as: "usuarioModificacion", foreignKey: "usuarioModificacionId"});
  Usuario.hasMany(Usuario, { as: "usuarios", foreignKey: "usuarioModificacionId"});
  Usuario.belongsTo(Usuario, { as: "usuarioRegistro", foreignKey: "usuarioRegistroId"});
  Usuario.hasMany(Usuario, { as: "usuarioRegistroUsuarios", foreignKey: "usuarioRegistroId"});

  return {
    Alumno: Alumno,
    Asesor: Asesor,
    Aula: Aula,
    Calificacion: Calificacion,
    Carrera: Carrera,
    DetalleAlumno: DetalleAlumno,
    GrupoAcademico: GrupoAcademico,
    Maestro: Maestro,
    Materia: Materia,
    MateriaAsesorada: MateriaAsesorada,
    MateriaMaestro: MateriaMaestro,
    ModuloSistema: ModuloSistema,
    Perfil: Perfil,
    PermisoModulo: PermisoModulo,
    Tutor: Tutor,
    TutorGrupo: TutorGrupo,
    Usuario: Usuario,
  };
}
