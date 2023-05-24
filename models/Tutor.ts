import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Grupo, GrupoId } from './Grupo';
import type { Maestro, MaestroId } from './Maestro';
import type { Usuario, UsuarioId } from './Usuario';

export interface TutorAttributes {
  id: number;
  maestroId: number;
  grupoId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type TutorPk = "id";
export type TutorId = Tutor[TutorPk];
export type TutorOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type TutorCreationAttributes = Optional<TutorAttributes, TutorOptionalAttributes>;

export class Tutor extends Model<TutorAttributes, TutorCreationAttributes> implements TutorAttributes {
  id!: number;
  maestroId!: number;
  grupoId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // Tutor belongsTo Grupo via grupoId
  grupo!: Grupo;
  getGrupo!: Sequelize.BelongsToGetAssociationMixin<Grupo>;
  setGrupo!: Sequelize.BelongsToSetAssociationMixin<Grupo, GrupoId>;
  createGrupo!: Sequelize.BelongsToCreateAssociationMixin<Grupo>;
  // Tutor belongsTo Maestro via maestroId
  maestro!: Maestro;
  getMaestro!: Sequelize.BelongsToGetAssociationMixin<Maestro>;
  setMaestro!: Sequelize.BelongsToSetAssociationMixin<Maestro, MaestroId>;
  createMaestro!: Sequelize.BelongsToCreateAssociationMixin<Maestro>;
  // Tutor belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Tutor belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Tutor {
    return Tutor.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    maestroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Maestro',
        key: 'id'
      },
      field: 'maestroID'
    },
    grupoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Grupo',
        key: 'id'
      },
      field: 'grupoID'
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
    tableName: 'Tutor',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Tutor_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
