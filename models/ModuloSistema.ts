import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Perfil, PerfilId } from './Perfil';
import type { PermisoModulo, PermisoModuloId } from './PermisoModulo';
import type { Usuario, UsuarioId } from './Usuario';

export interface ModuloSistemaAttributes {
  id: number;
  nombre: string;
  ruta?: string;
  icono?: string;
  moduloPadreId?: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type ModuloSistemaPk = "id";
export type ModuloSistemaId = ModuloSistema[ModuloSistemaPk];
export type ModuloSistemaOptionalAttributes = "id" | "ruta" | "icono" | "moduloPadreId" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type ModuloSistemaCreationAttributes = Optional<ModuloSistemaAttributes, ModuloSistemaOptionalAttributes>;

export class ModuloSistema extends Model<ModuloSistemaAttributes, ModuloSistemaCreationAttributes> implements ModuloSistemaAttributes {
  id!: number;
  nombre!: string;
  ruta?: string;
  icono?: string;
  moduloPadreId?: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // ModuloSistema belongsTo ModuloSistema via moduloPadreId
  moduloPadre!: ModuloSistema;
  getModuloPadre!: Sequelize.BelongsToGetAssociationMixin<ModuloSistema>;
  setModuloPadre!: Sequelize.BelongsToSetAssociationMixin<ModuloSistema, ModuloSistemaId>;
  createModuloPadre!: Sequelize.BelongsToCreateAssociationMixin<ModuloSistema>;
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
      allowNull: false,
      unique: "modulo_sistema_nombre_key"
    },
    ruta: {
      type: DataTypes.TEXT,
      allowNull: true,
      unique: "modulo_sistema_ruta_key"
    },
    icono: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: "NULL"
    },
    moduloPadreId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'modulo_sistema',
        key: 'id'
      },
      field: 'modulo_padre_id'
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
    tableName: 'modulo_sistema',
    schema: 'administracion',
    hasTrigger: true,
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "modulo_sistema_nombre_key",
        unique: true,
        fields: [
          { name: "nombre" },
        ]
      },
      {
        name: "modulo_sistema_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "modulo_sistema_ruta_key",
        unique: true,
        fields: [
          { name: "ruta" },
        ]
      },
    ]
  });
  }
}
