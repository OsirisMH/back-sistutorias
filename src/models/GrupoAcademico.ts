import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { Aula, AulaId } from './Aula';
import type { Carrera, CarreraId } from './Carrera';
import type { MateriaMaestro, MateriaMaestroId } from './MateriaMaestro';
import type { TutorGrupo, TutorGrupoId } from './TutorGrupo';
import type { Usuario, UsuarioId } from './Usuario';

export interface GrupoAcademicoAttributes {
  id: number;
  numeroGrupo: number;
  grado: number;
  turno: string;
  carreraId: number;
  aulaId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type GrupoAcademicoPk = "id";
export type GrupoAcademicoId = GrupoAcademico[GrupoAcademicoPk];
export type GrupoAcademicoOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type GrupoAcademicoCreationAttributes = Optional<GrupoAcademicoAttributes, GrupoAcademicoOptionalAttributes>;

export class GrupoAcademico extends Model<GrupoAcademicoAttributes, GrupoAcademicoCreationAttributes> implements GrupoAcademicoAttributes {
  id!: number;
  numeroGrupo!: number;
  grado!: number;
  turno!: string;
  carreraId!: number;
  aulaId!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // GrupoAcademico belongsTo Aula via aulaId
  aula!: Aula;
  getAula!: Sequelize.BelongsToGetAssociationMixin<Aula>;
  setAula!: Sequelize.BelongsToSetAssociationMixin<Aula, AulaId>;
  createAula!: Sequelize.BelongsToCreateAssociationMixin<Aula>;
  // GrupoAcademico belongsTo Carrera via carreraId
  carrera!: Carrera;
  getCarrera!: Sequelize.BelongsToGetAssociationMixin<Carrera>;
  setCarrera!: Sequelize.BelongsToSetAssociationMixin<Carrera, CarreraId>;
  createCarrera!: Sequelize.BelongsToCreateAssociationMixin<Carrera>;
  // GrupoAcademico hasMany Alumno via grupoAcademicoId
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
  // GrupoAcademico hasMany MateriaMaestro via grupoAcademicoId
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
  // GrupoAcademico hasMany TutorGrupo via grupoAcademicoId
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
  // GrupoAcademico belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // GrupoAcademico belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof GrupoAcademico {
    return GrupoAcademico.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    numeroGrupo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: "uc_grupo_unico",
      field: 'numero_grupo'
    },
    grado: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: "uc_grupo_unico"
    },
    turno: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: "uc_grupo_unico"
    },
    carreraId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'carrera',
        key: 'id'
      },
      unique: "uc_grupo_unico",
      field: 'carrera_id'
    },
    aulaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'aula',
        key: 'id'
      },
      field: 'aula_id'
    },
    habilitado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    usuarioRegistroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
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
      defaultValue: Sequelize.Sequelize.fn('now'),
      field: 'fecha_registro'
    },
    fechaModificacion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'fecha_modificacion'
    },
    borradoLogico: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'borrado_logico'
    }
  }, {
    sequelize,
    tableName: 'grupo_academico',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "grupo_academico_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "uc_grupo_unico",
        unique: true,
        fields: [
          { name: "numero_grupo" },
          { name: "grado" },
          { name: "turno" },
          { name: "carrera_id" },
        ]
      },
    ]
  });
  }
}
