import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { GrupoAcademico, GrupoAcademicoId } from './GrupoAcademico';
import type { Maestro, MaestroId } from './Maestro';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface MateriaMaestroAttributes {
  id: number;
  maestroId: number;
  materiaId: number;
  grupoAcademicoId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type MateriaMaestroPk = "id";
export type MateriaMaestroId = MateriaMaestro[MateriaMaestroPk];
export type MateriaMaestroOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type MateriaMaestroCreationAttributes = Optional<MateriaMaestroAttributes, MateriaMaestroOptionalAttributes>;

export class MateriaMaestro extends Model<MateriaMaestroAttributes, MateriaMaestroCreationAttributes> implements MateriaMaestroAttributes {
  id!: number;
  maestroId!: number;
  materiaId!: number;
  grupoAcademicoId!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // MateriaMaestro belongsTo GrupoAcademico via grupoAcademicoId
  grupoAcademico!: GrupoAcademico;
  getGrupoAcademico!: Sequelize.BelongsToGetAssociationMixin<GrupoAcademico>;
  setGrupoAcademico!: Sequelize.BelongsToSetAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  createGrupoAcademico!: Sequelize.BelongsToCreateAssociationMixin<GrupoAcademico>;
  // MateriaMaestro belongsTo Maestro via maestroId
  maestro!: Maestro;
  getMaestro!: Sequelize.BelongsToGetAssociationMixin<Maestro>;
  setMaestro!: Sequelize.BelongsToSetAssociationMixin<Maestro, MaestroId>;
  createMaestro!: Sequelize.BelongsToCreateAssociationMixin<Maestro>;
  // MateriaMaestro belongsTo Materia via materiaId
  materium!: Materia;
  getMaterium!: Sequelize.BelongsToGetAssociationMixin<Materia>;
  setMaterium!: Sequelize.BelongsToSetAssociationMixin<Materia, MateriaId>;
  createMaterium!: Sequelize.BelongsToCreateAssociationMixin<Materia>;
  // MateriaMaestro belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // MateriaMaestro belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof MateriaMaestro {
    return MateriaMaestro.init({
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
        model: 'maestro',
        key: 'id'
      },
      field: 'maestro_id'
    },
    materiaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'materia',
        key: 'id'
      },
      field: 'materia_id'
    },
    grupoAcademicoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'grupo_academico',
        key: 'id'
      },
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
    tableName: 'materia_maestro',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "materia_maestro_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
