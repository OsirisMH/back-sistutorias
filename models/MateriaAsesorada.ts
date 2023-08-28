import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Asesor, AsesorId } from './Asesor';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface MateriaAsesoradaAttributes {
  id: number;
  asesorId: number;
  materiaId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type MateriaAsesoradaPk = "id";
export type MateriaAsesoradaId = MateriaAsesorada[MateriaAsesoradaPk];
export type MateriaAsesoradaOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type MateriaAsesoradaCreationAttributes = Optional<MateriaAsesoradaAttributes, MateriaAsesoradaOptionalAttributes>;

export class MateriaAsesorada extends Model<MateriaAsesoradaAttributes, MateriaAsesoradaCreationAttributes> implements MateriaAsesoradaAttributes {
  id!: number;
  asesorId!: number;
  materiaId!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // MateriaAsesorada belongsTo Asesor via asesorId
  asesor!: Asesor;
  getAsesor!: Sequelize.BelongsToGetAssociationMixin<Asesor>;
  setAsesor!: Sequelize.BelongsToSetAssociationMixin<Asesor, AsesorId>;
  createAsesor!: Sequelize.BelongsToCreateAssociationMixin<Asesor>;
  // MateriaAsesorada belongsTo Materia via materiaId
  materium!: Materia;
  getMaterium!: Sequelize.BelongsToGetAssociationMixin<Materia>;
  setMaterium!: Sequelize.BelongsToSetAssociationMixin<Materia, MateriaId>;
  createMaterium!: Sequelize.BelongsToCreateAssociationMixin<Materia>;
  // MateriaAsesorada belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // MateriaAsesorada belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof MateriaAsesorada {
    return MateriaAsesorada.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    asesorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'asesor',
        key: 'id'
      },
      field: 'asesor_id'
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
    tableName: 'materia_asesorada',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "materia_asesorada_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
