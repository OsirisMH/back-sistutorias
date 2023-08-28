import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { GrupoAcademico, GrupoAcademicoId } from './GrupoAcademico';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface CarreraAttributes {
  id: number;
  nombre: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type CarreraPk = "id";
export type CarreraId = Carrera[CarreraPk];
export type CarreraOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type CarreraCreationAttributes = Optional<CarreraAttributes, CarreraOptionalAttributes>;

export class Carrera extends Model<CarreraAttributes, CarreraCreationAttributes> implements CarreraAttributes {
  id!: number;
  nombre!: string;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Carrera hasMany Alumno via carreraId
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
  // Carrera hasMany GrupoAcademico via carreraId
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
  // Carrera hasMany Materia via carreraId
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
  // Carrera belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Carrera belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Carrera {
    return Carrera.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: "carrera_nombre_key"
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
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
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
    tableName: 'carrera',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "carrera_nombre_key",
        unique: true,
        fields: [
          { name: "nombre" },
        ]
      },
      {
        name: "carrera_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
