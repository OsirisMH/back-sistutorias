import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ModuloSistema, ModuloSistemaId } from './ModuloSistema';
import type { Rol, RolId } from './Rol';
import type { Usuario, UsuarioId } from './Usuario';

export interface PermisoModuloAttributes {
  rolId: number;
  moduloSistemaId: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type PermisoModuloPk = "rolId" | "moduloSistemaId";
export type PermisoModuloId = PermisoModulo[PermisoModuloPk];
export type PermisoModuloOptionalAttributes = "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type PermisoModuloCreationAttributes = Optional<PermisoModuloAttributes, PermisoModuloOptionalAttributes>;

export class PermisoModulo extends Model<PermisoModuloAttributes, PermisoModuloCreationAttributes> implements PermisoModuloAttributes {
  rolId!: number;
  moduloSistemaId!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // PermisoModulo belongsTo ModuloSistema via moduloSistemaId
  moduloSistema!: ModuloSistema;
  getModuloSistema!: Sequelize.BelongsToGetAssociationMixin<ModuloSistema>;
  setModuloSistema!: Sequelize.BelongsToSetAssociationMixin<ModuloSistema, ModuloSistemaId>;
  createModuloSistema!: Sequelize.BelongsToCreateAssociationMixin<ModuloSistema>;
  // PermisoModulo belongsTo Rol via rolId
  rol!: Rol;
  getRol!: Sequelize.BelongsToGetAssociationMixin<Rol>;
  setRol!: Sequelize.BelongsToSetAssociationMixin<Rol, RolId>;
  createRol!: Sequelize.BelongsToCreateAssociationMixin<Rol>;
  // PermisoModulo belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // PermisoModulo belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof PermisoModulo {
    return PermisoModulo.init({
    rolId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'rol',
        key: 'id'
      },
      field: 'rol_id'
    },
    moduloSistemaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'modulo_sistema',
        key: 'id'
      },
      field: 'modulo_sistema_id'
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
      defaultValue: Sequelize.Sequelize.fn('now'),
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
    tableName: 'permiso_modulo',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "permiso_modulo_pkey",
        unique: true,
        fields: [
          { name: "rol_id" },
          { name: "modulo_sistema_id" },
        ]
      },
    ]
  });
  }
}
