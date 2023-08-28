import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { GrupoAcademico, GrupoAcademicoId } from './GrupoAcademico';
import type { Tutor, TutorId } from './Tutor';
import type { Usuario, UsuarioId } from './Usuario';

export interface TutorGrupoAttributes {
  id: number;
  tutorId: number;
  grupoAcademicoId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type TutorGrupoPk = "id";
export type TutorGrupoId = TutorGrupo[TutorGrupoPk];
export type TutorGrupoOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type TutorGrupoCreationAttributes = Optional<TutorGrupoAttributes, TutorGrupoOptionalAttributes>;

export class TutorGrupo extends Model<TutorGrupoAttributes, TutorGrupoCreationAttributes> implements TutorGrupoAttributes {
  id!: number;
  tutorId!: number;
  grupoAcademicoId!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // TutorGrupo belongsTo GrupoAcademico via grupoAcademicoId
  grupoAcademico!: GrupoAcademico;
  getGrupoAcademico!: Sequelize.BelongsToGetAssociationMixin<GrupoAcademico>;
  setGrupoAcademico!: Sequelize.BelongsToSetAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  createGrupoAcademico!: Sequelize.BelongsToCreateAssociationMixin<GrupoAcademico>;
  // TutorGrupo belongsTo Tutor via tutorId
  tutor!: Tutor;
  getTutor!: Sequelize.BelongsToGetAssociationMixin<Tutor>;
  setTutor!: Sequelize.BelongsToSetAssociationMixin<Tutor, TutorId>;
  createTutor!: Sequelize.BelongsToCreateAssociationMixin<Tutor>;
  // TutorGrupo belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // TutorGrupo belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof TutorGrupo {
    return TutorGrupo.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    tutorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tutor',
        key: 'id'
      },
      field: 'tutor_id'
    },
    grupoAcademicoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'grupo_academico',
        key: 'id'
      },
      unique: "tutor_grupo_grupo_academico_id_key",
      field: 'grupo_academico_id'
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
    tableName: 'tutor_grupo',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "tutor_grupo_grupo_academico_id_key",
        unique: true,
        fields: [
          { name: "grupo_academico_id" },
        ]
      },
      {
        name: "tutor_grupo_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
