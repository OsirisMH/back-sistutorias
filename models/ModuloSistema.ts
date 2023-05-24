import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Perfil, PerfilId } from './Perfil';
import type { PermisoModulo, PermisoModuloId } from './PermisoModulo';
import type { Usuario, UsuarioId } from './Usuario';

export interface ModuloSistemaAttributes {
  id: number;
  nombre: string;
  ruta: string;
  icono?: string;
  moduloPadreId?: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type ModuloSistemaPk = "id";
export type ModuloSistemaId = ModuloSistema[ModuloSistemaPk];
export type ModuloSistemaOptionalAttributes = "id" | "icono" | "moduloPadreId" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type ModuloSistemaCreationAttributes = Optional<ModuloSistemaAttributes, ModuloSistemaOptionalAttributes>;

export class ModuloSistema extends Model<ModuloSistemaAttributes, ModuloSistemaCreationAttributes> implements ModuloSistemaAttributes {
  id!: number;
  nombre!: string;
  ruta!: string;
  icono?: string;
  moduloPadreId?: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // ModuloSistema belongsToMany Perfil via moduloSistemaId and perfilId
  perfilIdPerfils!: Perfil[];
  getPerfilIdPerfils!: Sequelize.BelongsToManyGetAssociationsMixin<Perfil>;
  setPerfilIdPerfils!: Sequelize.BelongsToManySetAssociationsMixin<Perfil, PerfilId>;
  addPerfilIdPerfil!: Sequelize.BelongsToManyAddAssociationMixin<Perfil, PerfilId>;
  addPerfilIdPerfils!: Sequelize.BelongsToManyAddAssociationsMixin<Perfil, PerfilId>;
  createPerfilIdPerfil!: Sequelize.BelongsToManyCreateAssociationMixin<Perfil>;
  removePerfilIdPerfil!: Sequelize.BelongsToManyRemoveAssociationMixin<Perfil, PerfilId>;
  removePerfilIdPerfils!: Sequelize.BelongsToManyRemoveAssociationsMixin<Perfil, PerfilId>;
  hasPerfilIdPerfil!: Sequelize.BelongsToManyHasAssociationMixin<Perfil, PerfilId>;
  hasPerfilIdPerfils!: Sequelize.BelongsToManyHasAssociationsMixin<Perfil, PerfilId>;
  countPerfilIdPerfils!: Sequelize.BelongsToManyCountAssociationsMixin;
  // ModuloSistema hasMany PermisoModulo via moduloSistemaId
  permisoModulos!: PermisoModulo[];
  getPermisoModulos!: Sequelize.HasManyGetAssociationsMixin<PermisoModulo>;
  setPermisoModulos!: Sequelize.HasManySetAssociationsMixin<PermisoModulo, PermisoModuloId>;
  addPermisoModulo!: Sequelize.HasManyAddAssociationMixin<PermisoModulo, PermisoModuloId>;
  addPermisoModulos!: Sequelize.HasManyAddAssociationsMixin<PermisoModulo, PermisoModuloId>;
  createPermisoModulo!: Sequelize.HasManyCreateAssociationMixin<PermisoModulo>;
  removePermisoModulo!: Sequelize.HasManyRemoveAssociationMixin<PermisoModulo, PermisoModuloId>;
  removePermisoModulos!: Sequelize.HasManyRemoveAssociationsMixin<PermisoModulo, PermisoModuloId>;
  hasPermisoModulo!: Sequelize.HasManyHasAssociationMixin<PermisoModulo, PermisoModuloId>;
  hasPermisoModulos!: Sequelize.HasManyHasAssociationsMixin<PermisoModulo, PermisoModuloId>;
  countPermisoModulos!: Sequelize.HasManyCountAssociationsMixin;
  // ModuloSistema belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // ModuloSistema belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof ModuloSistema {
    return ModuloSistema.init({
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
    ruta: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    icono: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: "NULL"
    },
    moduloPadreId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'moduloPadreID'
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
    tableName: 'ModuloSistema',
    schema: 'administracion',
    hasTrigger: true,
    timestamps: false,
    indexes: [
      {
        name: "ModuloSistema_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
