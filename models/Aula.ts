import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { GrupoAcademico, GrupoAcademicoId } from './GrupoAcademico';
import type { Usuario, UsuarioId } from './Usuario';

export interface AulaAttributes {
  id: number;
  numeroAula: number;
  modulo: string;
  piso: number;
  capacidad: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type AulaPk = "id";
export type AulaId = Aula[AulaPk];
export type AulaOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type AulaCreationAttributes = Optional<AulaAttributes, AulaOptionalAttributes>;

export class Aula extends Model<AulaAttributes, AulaCreationAttributes> implements AulaAttributes {
  id!: number;
  numeroAula!: number;
  modulo!: string;
  piso!: number;
  capacidad!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Aula hasMany GrupoAcademico via aulaId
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
  // Aula belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Aula belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Aula {
    return Aula.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    numeroAula: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: "uc_aula_unico",
      field: 'numero_aula'
    },
    modulo: {
      type: DataTypes.STRING(3),
      allowNull: false,
      unique: "uc_aula_unico"
    },
    piso: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      unique: "uc_aula_unico"
    },
    capacidad: {
      type: DataTypes.INTEGER,
      allowNull: false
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
    tableName: 'aula',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "aula_numero_aula_key",
        unique: true,
        fields: [
          { name: "numero_aula" },
        ]
      },
      {
        name: "aula_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "uc_aula_unico",
        unique: true,
        fields: [
          { name: "numero_aula" },
          { name: "modulo" },
          { name: "piso" },
        ]
      },
    ]
  });
  }
}
