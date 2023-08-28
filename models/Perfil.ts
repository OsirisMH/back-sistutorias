import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ModuloSistema, ModuloSistemaId } from './ModuloSistema';
import type { PermisoModulo, PermisoModuloId } from './PermisoModulo';
import type { Usuario, UsuarioId } from './Usuario';

export interface PerfilAttributes {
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

export type PerfilPk = "id";
export type PerfilId = Perfil[PerfilPk];
export type PerfilOptionalAttributes = "id" | "descripcion" | "habilitado" | "borradoLogico" | "usuarioRegistroId" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion";
export type PerfilCreationAttributes = Optional<PerfilAttributes, PerfilOptionalAttributes>;

export class Perfil extends Model<PerfilAttributes, PerfilCreationAttributes> implements PerfilAttributes {
  id!: number;
  nombre!: string;
  descripcion?: string;
  habilitado!: boolean;
  borradoLogico?: Date;
  usuarioRegistroId?: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;

  // Perfil belongsToMany ModuloSistema via perfilId and moduloSistemaId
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
  // Perfil hasMany PermisoModulo via perfilId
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
  // Perfil hasMany Usuario via perfilId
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
  // Perfil belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Perfil belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Perfil {
    return Perfil.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: "perfil_nombre_key"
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
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      field: 'fecha_registro'
    },
    fechaModificacion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'fecha_modificacion'
    }
  }, {
    sequelize,
    tableName: 'perfil',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "perfil_nombre_key",
        unique: true,
        fields: [
          { name: "nombre" },
        ]
      },
      {
        name: "perfil_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
