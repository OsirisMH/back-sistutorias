import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { MateriaMaestro, MateriaMaestroId } from './MateriaMaestro';
import type { Tutor, TutorCreationAttributes, TutorId } from './Tutor';
import type { Usuario, UsuarioId } from './Usuario';

export interface MaestroAttributes {
  id: number;
  nombre: string;
  apellido: string;
  correoElectronico?: string;
  telefono?: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type MaestroPk = "id";
export type MaestroId = Maestro[MaestroPk];
export type MaestroOptionalAttributes = "id" | "correoElectronico" | "telefono" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type MaestroCreationAttributes = Optional<MaestroAttributes, MaestroOptionalAttributes>;

export class Maestro extends Model<MaestroAttributes, MaestroCreationAttributes> implements MaestroAttributes {
  id!: number;
  nombre!: string;
  apellido!: string;
  correoElectronico?: string;
  telefono?: string;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Maestro hasMany Calificacion via maestroId
  calificacions!: Calificacion[];
  getCalificacions!: Sequelize.HasManyGetAssociationsMixin<Calificacion>;
  setCalificacions!: Sequelize.HasManySetAssociationsMixin<Calificacion, CalificacionId>;
  addCalificacion!: Sequelize.HasManyAddAssociationMixin<Calificacion, CalificacionId>;
  addCalificacions!: Sequelize.HasManyAddAssociationsMixin<Calificacion, CalificacionId>;
  createCalificacion!: Sequelize.HasManyCreateAssociationMixin<Calificacion>;
  removeCalificacion!: Sequelize.HasManyRemoveAssociationMixin<Calificacion, CalificacionId>;
  removeCalificacions!: Sequelize.HasManyRemoveAssociationsMixin<Calificacion, CalificacionId>;
  hasCalificacion!: Sequelize.HasManyHasAssociationMixin<Calificacion, CalificacionId>;
  hasCalificacions!: Sequelize.HasManyHasAssociationsMixin<Calificacion, CalificacionId>;
  countCalificacions!: Sequelize.HasManyCountAssociationsMixin;
  // Maestro hasMany MateriaMaestro via maestroId
  materiaMaestros!: MateriaMaestro[];
  getMateriaMaestros!: Sequelize.HasManyGetAssociationsMixin<MateriaMaestro>;
  setMateriaMaestros!: Sequelize.HasManySetAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  addMateriaMaestro!: Sequelize.HasManyAddAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  addMateriaMaestros!: Sequelize.HasManyAddAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  createMateriaMaestro!: Sequelize.HasManyCreateAssociationMixin<MateriaMaestro>;
  removeMateriaMaestro!: Sequelize.HasManyRemoveAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  removeMateriaMaestros!: Sequelize.HasManyRemoveAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  hasMateriaMaestro!: Sequelize.HasManyHasAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  hasMateriaMaestros!: Sequelize.HasManyHasAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  countMateriaMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Maestro hasOne Tutor via maestroId
  tutor!: Tutor;
  getTutor!: Sequelize.HasOneGetAssociationMixin<Tutor>;
  setTutor!: Sequelize.HasOneSetAssociationMixin<Tutor, TutorId>;
  createTutor!: Sequelize.HasOneCreateAssociationMixin<Tutor>;
  // Maestro hasMany Usuario via maestroId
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
    apellido: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    correoElectronico: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: "maestro_correo_electronico_key",
      field: 'correo_electronico'
    },
    telefono: {
      type: DataTypes.STRING(10),
      allowNull: true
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
    tableName: 'maestro',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "maestro_correo_electronico_key",
        unique: true,
        fields: [
          { name: "correo_electronico" },
        ]
      },
      {
        name: "maestro_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
