import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { Grupo, GrupoId } from './Grupo';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface CarreraAttributes {
  id: number;
  nombre: string;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type CarreraPk = "id";
export type CarreraId = Carrera[CarreraPk];
export type CarreraOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type CarreraCreationAttributes = Optional<CarreraAttributes, CarreraOptionalAttributes>;

export class Carrera extends Model<CarreraAttributes, CarreraCreationAttributes> implements CarreraAttributes {
  id!: number;
  nombre!: string;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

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
  // Carrera hasMany Grupo via carreraId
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
      allowNull: false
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
    }
  }, {
    sequelize,
    tableName: 'Carrera',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Carrera_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
