import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Carrera, CarreraId } from './Carrera';
import type { Tutor, TutorId } from './Tutor';
import type { Usuario, UsuarioId } from './Usuario';

export interface GrupoAttributes {
  id: number;
  grupo: number;
  grado: number;
  carreraId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type GrupoPk = "id";
export type GrupoId = Grupo[GrupoPk];
export type GrupoOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type GrupoCreationAttributes = Optional<GrupoAttributes, GrupoOptionalAttributes>;

export class Grupo extends Model<GrupoAttributes, GrupoCreationAttributes> implements GrupoAttributes {
  id!: number;
  grupo!: number;
  grado!: number;
  carreraId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // Grupo belongsTo Carrera via carreraId
  carrera!: Carrera;
  getCarrera!: Sequelize.BelongsToGetAssociationMixin<Carrera>;
  setCarrera!: Sequelize.BelongsToSetAssociationMixin<Carrera, CarreraId>;
  createCarrera!: Sequelize.BelongsToCreateAssociationMixin<Carrera>;
  // Grupo hasMany Tutor via grupoId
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
  // Grupo belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Grupo belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Grupo {
    return Grupo.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    grupo: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    grado: {
      type: DataTypes.INTEGER,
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
    tableName: 'Grupo',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Grupo_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
