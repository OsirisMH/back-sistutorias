import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ModuloSistema, ModuloSistemaId } from './ModuloSistema';
import type { Perfil, PerfilId } from './Perfil';
import type { Usuario, UsuarioId } from './Usuario';

export interface PermisoModuloAttributes {
  perfilId: number;
  moduloSistemaId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type PermisoModuloPk = "perfilId" | "moduloSistemaId";
export type PermisoModuloId = PermisoModulo[PermisoModuloPk];
export type PermisoModuloOptionalAttributes = "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type PermisoModuloCreationAttributes = Optional<PermisoModuloAttributes, PermisoModuloOptionalAttributes>;

export class PermisoModulo extends Model<PermisoModuloAttributes, PermisoModuloCreationAttributes> implements PermisoModuloAttributes {
  perfilId!: number;
  moduloSistemaId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // PermisoModulo belongsTo ModuloSistema via moduloSistemaId
  moduloSistema!: ModuloSistema;
  getModuloSistema!: Sequelize.BelongsToGetAssociationMixin<ModuloSistema>;
  setModuloSistema!: Sequelize.BelongsToSetAssociationMixin<ModuloSistema, ModuloSistemaId>;
  createModuloSistema!: Sequelize.BelongsToCreateAssociationMixin<ModuloSistema>;
  // PermisoModulo belongsTo Perfil via perfilId
  perfil!: Perfil;
  getPerfil!: Sequelize.BelongsToGetAssociationMixin<Perfil>;
  setPerfil!: Sequelize.BelongsToSetAssociationMixin<Perfil, PerfilId>;
  createPerfil!: Sequelize.BelongsToCreateAssociationMixin<Perfil>;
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
    perfilId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'Perfil',
        key: 'id'
      },
      field: 'perfilID'
    },
    moduloSistemaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'ModuloSistema',
        key: 'id'
      },
      field: 'moduloSistemaID'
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
    tableName: 'PermisoModulo',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "PermisoModulo_pkey",
        unique: true,
        fields: [
          { name: "perfilID" },
          { name: "moduloSistemaID" },
        ]
      },
    ]
  });
  }
}
