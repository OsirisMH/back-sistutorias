import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { MateriaAsesoradaMaestro, MateriaAsesoradaMaestroId } from './MateriaAsesoradaMaestro';
import type { Usuario, UsuarioId } from './Usuario';

export interface AsesorMaestroAttributes {
  id: number;
  maestroId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type AsesorMaestroPk = "id";
export type AsesorMaestroId = AsesorMaestro[AsesorMaestroPk];
export type AsesorMaestroOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type AsesorMaestroCreationAttributes = Optional<AsesorMaestroAttributes, AsesorMaestroOptionalAttributes>;

export class AsesorMaestro extends Model<AsesorMaestroAttributes, AsesorMaestroCreationAttributes> implements AsesorMaestroAttributes {
  id!: number;
  maestroId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // AsesorMaestro belongsTo Alumno via maestroId
  maestro!: Alumno;
  getMaestro!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setMaestro!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createMaestro!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
  // AsesorMaestro hasMany MateriaAsesoradaMaestro via maestroAsesorId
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
  // AsesorMaestro belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // AsesorMaestro belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof AsesorMaestro {
    return AsesorMaestro.init({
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
        model: 'Alumno',
        key: 'id'
      },
      field: 'maestroID'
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
    tableName: 'AsesorMaestro',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "AsesorMaestro_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
