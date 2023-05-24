import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { Carrera, CarreraId } from './Carrera';
import type { MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId } from './MateriaAsesoradaAlumno';
import type { MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId } from './MateriaAsesoradaMaestro';
import type { Usuario, UsuarioId } from './Usuario';

export interface MateriaAttributes {
  id: number;
  nombre: string;
  carreraId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type MateriaPk = "id";
export type MateriaId = Materia[MateriaPk];
export type MateriaOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type MateriaCreationAttributes = Optional<MateriaAttributes, MateriaOptionalAttributes>;

export class Materia extends Model<MateriaAttributes, MateriaCreationAttributes> implements MateriaAttributes {
  id!: number;
  nombre!: string;
  carreraId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // Materia belongsTo Carrera via carreraId
  carrera!: Carrera;
  getCarrera!: Sequelize.BelongsToGetAssociationMixin<Carrera>;
  setCarrera!: Sequelize.BelongsToSetAssociationMixin<Carrera, CarreraId>;
  createCarrera!: Sequelize.BelongsToCreateAssociationMixin<Carrera>;
  // Materia hasMany Calificacion via materiaId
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
  // Materia hasMany MateriaAsesoradaAlumno via materiaId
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
  // Materia hasMany MateriaAsesoradaMaestro via materiaId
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
  // Materia belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Materia belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Materia {
    return Materia.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    carreraId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Carrera',
        key: 'id'
      },
      field: 'carreraID'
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
    tableName: 'Materia',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Materia_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
