import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Maestro, MaestroId } from './Maestro';
import type { TutorGrupo, TutorGrupoId } from './TutorGrupo';
import type { Usuario, UsuarioId } from './Usuario';

export interface TutorAttributes {
  id: number;
  maestroId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type TutorPk = "id";
export type TutorId = Tutor[TutorPk];
export type TutorOptionalAttributes = "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type TutorCreationAttributes = Optional<TutorAttributes, TutorOptionalAttributes>;

export class Tutor extends Model<TutorAttributes, TutorCreationAttributes> implements TutorAttributes {
  id!: number;
  maestroId!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Tutor belongsTo Maestro via maestroId
  maestro!: Maestro;
  getMaestro!: Sequelize.BelongsToGetAssociationMixin<Maestro>;
  setMaestro!: Sequelize.BelongsToSetAssociationMixin<Maestro, MaestroId>;
  createMaestro!: Sequelize.BelongsToCreateAssociationMixin<Maestro>;
  // Tutor hasMany TutorGrupo via tutorId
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
  // Tutor belongsTo Usuario via id
  idUsuario!: Usuario;
  getIdUsuario!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setIdUsuario!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createIdUsuario!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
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
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'usuario',
        key: 'id'
      }
    },
    maestroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'maestro',
        key: 'id'
      },
      unique: "tutor_maestro_id_key",
      field: 'maestro_id'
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
    tableName: 'tutor',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "tutor_maestro_id_key",
        unique: true,
        fields: [
          { name: "maestro_id" },
        ]
      },
      {
        name: "tutor_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
