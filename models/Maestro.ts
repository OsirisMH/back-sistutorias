import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Tutor, TutorId } from './Tutor';
import type { Usuario, UsuarioId } from './Usuario';

export interface MaestroAttributes {
  id: number;
  nombre: string;
  correo: string;
  telefono?: string;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type MaestroPk = "id";
export type MaestroId = Maestro[MaestroPk];
export type MaestroOptionalAttributes = "id" | "telefono" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type MaestroCreationAttributes = Optional<MaestroAttributes, MaestroOptionalAttributes>;

export class Maestro extends Model<MaestroAttributes, MaestroCreationAttributes> implements MaestroAttributes {
  id!: number;
  nombre!: string;
  correo!: string;
  telefono?: string;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // Maestro hasMany Tutor via maestroId
  tutors!: Tutor[];
  getTutors!: Sequelize.HasManyGetAssociationsMixin<Tutor>;
  setTutors!: Sequelize.HasManySetAssociationsMixin<Tutor, TutorId>;
  addTutor!: Sequelize.HasManyAddAssociationMixin<Tutor, TutorId>;
  addTutors!: Sequelize.HasManyAddAssociationsMixin<Tutor, TutorId>;
  createTutor!: Sequelize.HasManyCreateAssociationMixin<Tutor>;
  removeTutor!: Sequelize.HasManyRemoveAssociationMixin<Tutor, TutorId>;
  removeTutors!: Sequelize.HasManyRemoveAssociationsMixin<Tutor, TutorId>;
  hasTutor!: Sequelize.HasManyHasAssociationMixin<Tutor, TutorId>;
  hasTutors!: Sequelize.HasManyHasAssociationsMixin<Tutor, TutorId>;
  countTutors!: Sequelize.HasManyCountAssociationsMixin;
  // Maestro hasMany Usuario via maestroAsesorId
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
  // Maestro belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Maestro belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Maestro {
    return Maestro.init({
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
    correo: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    telefono: {
      type: DataTypes.STRING(10),
      allowNull: true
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
    tableName: 'Maestro',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Maestro_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
