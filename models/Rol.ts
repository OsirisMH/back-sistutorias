import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ModuloSistema, ModuloSistemaId } from './ModuloSistema';
import type { PermisoModulo, PermisoModuloId } from './PermisoModulo';
import type { Usuario, UsuarioId } from './Usuario';

export interface RolAttributes {
  id: number;
  nombre: string;
  descripcion?: string;
  habilitado: boolean;
  borradoLogico?: Date;
  usuarioRegistroId?: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
}

export type RolPk = "id";
export type RolId = Rol[RolPk];
export type RolOptionalAttributes = "id" | "descripcion" | "habilitado" | "borradoLogico" | "usuarioRegistroId" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion";
export type RolCreationAttributes = Optional<RolAttributes, RolOptionalAttributes>;

export class Rol extends Model<RolAttributes, RolCreationAttributes> implements RolAttributes {
  id!: number;
  nombre!: string;
  descripcion?: string;
  habilitado!: boolean;
  borradoLogico?: Date;
  usuarioRegistroId?: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;

  // Rol belongsToMany ModuloSistema via rolId and moduloSistemaId
  moduloSistemaIdModuloSistemas!: ModuloSistema[];
  getModuloSistemaIdModuloSistemas!: Sequelize.BelongsToManyGetAssociationsMixin<ModuloSistema>;
  setModuloSistemaIdModuloSistemas!: Sequelize.BelongsToManySetAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  addModuloSistemaIdModuloSistema!: Sequelize.BelongsToManyAddAssociationMixin<ModuloSistema, ModuloSistemaId>;
  addModuloSistemaIdModuloSistemas!: Sequelize.BelongsToManyAddAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  createModuloSistemaIdModuloSistema!: Sequelize.BelongsToManyCreateAssociationMixin<ModuloSistema>;
  removeModuloSistemaIdModuloSistema!: Sequelize.BelongsToManyRemoveAssociationMixin<ModuloSistema, ModuloSistemaId>;
  removeModuloSistemaIdModuloSistemas!: Sequelize.BelongsToManyRemoveAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  hasModuloSistemaIdModuloSistema!: Sequelize.BelongsToManyHasAssociationMixin<ModuloSistema, ModuloSistemaId>;
  hasModuloSistemaIdModuloSistemas!: Sequelize.BelongsToManyHasAssociationsMixin<ModuloSistema, ModuloSistemaId>;
  countModuloSistemaIdModuloSistemas!: Sequelize.BelongsToManyCountAssociationsMixin;
  // Rol hasMany PermisoModulo via rolId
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
  // Rol hasMany Usuario via rolId
  usuarios!: Usuario[];
  getUsuarios!: Sequelize.HasManyGetAssociationsMixin<Usuario>;
  setUsuarios!: Sequelize.HasManySetAssociationsMixin<Usuario, UsuarioId>;
  addUsuario!: Sequelize.HasManyAddAssociationMixin<Usuario, UsuarioId>;
  addUsuarios!: Sequelize.HasManyAddAssociationsMixin<Usuario, UsuarioId>;
  createUsuario!: Sequelize.HasManyCreateAssociationMixin<Usuario>;
  removeUsuario!: Sequelize.HasManyRemoveAssociationMixin<Usuario, UsuarioId>;
  removeUsuarios!: Sequelize.HasManyRemoveAssociationsMixin<Usuario, UsuarioId>;
  hasUsuario!: Sequelize.HasManyHasAssociationMixin<Usuario, UsuarioId>;
  hasUsuarios!: Sequelize.HasManyHasAssociationsMixin<Usuario, UsuarioId>;
  countUsuarios!: Sequelize.HasManyCountAssociationsMixin;
  // Rol belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Rol belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Rol {
    return Rol.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: "rol_nombre_key"
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    habilitado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    borradoLogico: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'borrado_logico'
    },
    usuarioRegistroId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1,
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
      defaultValue: Sequelize.Sequelize.fn('now'),
      field: 'fecha_registro'
    },
    fechaModificacion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'fecha_modificacion'
    }
  }, {
    sequelize,
    tableName: 'rol',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "rol_nombre_key",
        unique: true,
        fields: [
          { name: "nombre" },
        ]
      },
      {
        name: "rol_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
