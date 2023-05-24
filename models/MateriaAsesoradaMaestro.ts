import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { AsesorMaestro, AsesorMaestroId } from './AsesorMaestro';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface MateriaAsesoradaMaestroAttributes {
  id: number;
  maestroAsesorId: number;
  materiaId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type MateriaAsesoradaMaestroPk = "id";
export type MateriaAsesoradaMaestroId = MateriaAsesoradaMaestro[MateriaAsesoradaMaestroPk];
export type MateriaAsesoradaMaestroOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type MateriaAsesoradaMaestroCreationAttributes = Optional<MateriaAsesoradaMaestroAttributes, MateriaAsesoradaMaestroOptionalAttributes>;

export class MateriaAsesoradaMaestro extends Model<MateriaAsesoradaMaestroAttributes, MateriaAsesoradaMaestroCreationAttributes> implements MateriaAsesoradaMaestroAttributes {
  id!: number;
  maestroAsesorId!: number;
  materiaId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // MateriaAsesoradaMaestro belongsTo AsesorMaestro via maestroAsesorId
  maestroAsesor!: AsesorMaestro;
  getMaestroAsesor!: Sequelize.BelongsToGetAssociationMixin<AsesorMaestro>;
  setMaestroAsesor!: Sequelize.BelongsToSetAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  createMaestroAsesor!: Sequelize.BelongsToCreateAssociationMixin<AsesorMaestro>;
  // MateriaAsesoradaMaestro belongsTo Materia via materiaId
  materium!: Materia;
  getMaterium!: Sequelize.BelongsToGetAssociationMixin<Materia>;
  setMaterium!: Sequelize.BelongsToSetAssociationMixin<Materia, MateriaId>;
  createMaterium!: Sequelize.BelongsToCreateAssociationMixin<Materia>;
  // MateriaAsesoradaMaestro belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // MateriaAsesoradaMaestro belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof MateriaAsesoradaMaestro {
    return MateriaAsesoradaMaestro.init({
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    maestroAsesorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'AsesorMaestro',
        key: 'id'
      },
      field: 'maestroAsesorID'
    },
    materiaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Materia',
        key: 'id'
      },
      field: 'materiaID'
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
    tableName: 'MateriaAsesoradaMaestro',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "MateriaAsesoradaMaestro_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
