import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Asesor, AsesorCreationAttributes, AsesorId } from './Asesor';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { Carrera, CarreraId } from './Carrera';
import type { DetalleAlumno, DetalleAlumnoCreationAttributes, DetalleAlumnoId } from './DetalleAlumno';
import type { GrupoAcademico, GrupoAcademicoId } from './GrupoAcademico';
import type { Usuario, UsuarioId } from './Usuario';

export interface AlumnoAttributes {
  id: number;
  numeroCuenta: string;
  nombre: string;
  apellido: string;
  grupoAcademicoId: number;
  carreraId: number;
  fechaIngreso: string;
  fechaCulminacion: string;
  telefono?: string;
  correoElectronico?: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type AlumnoPk = "id";
export type AlumnoId = Alumno[AlumnoPk];
export type AlumnoOptionalAttributes = "id" | "telefono" | "correoElectronico" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type AlumnoCreationAttributes = Optional<AlumnoAttributes, AlumnoOptionalAttributes>;

export class Alumno extends Model<AlumnoAttributes, AlumnoCreationAttributes> implements AlumnoAttributes {
  id!: number;
  numeroCuenta!: string;
  nombre!: string;
  apellido!: string;
  grupoAcademicoId!: number;
  carreraId!: number;
  fechaIngreso!: string;
  fechaCulminacion!: string;
  telefono?: string;
  correoElectronico?: string;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Alumno hasOne Asesor via alumnoId
  asesor!: Asesor;
  getAsesor!: Sequelize.HasOneGetAssociationMixin<Asesor>;
  setAsesor!: Sequelize.HasOneSetAssociationMixin<Asesor, AsesorId>;
  createAsesor!: Sequelize.HasOneCreateAssociationMixin<Asesor>;
  // Alumno hasMany Calificacion via alumnoId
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
  // Alumno hasOne DetalleAlumno via alumnoId
  detalleAlumno!: DetalleAlumno;
  getDetalleAlumno!: Sequelize.HasOneGetAssociationMixin<DetalleAlumno>;
  setDetalleAlumno!: Sequelize.HasOneSetAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  createDetalleAlumno!: Sequelize.HasOneCreateAssociationMixin<DetalleAlumno>;
  // Alumno hasMany Usuario via alumnoId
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
  // Alumno belongsTo Carrera via carreraId
  carrera!: Carrera;
  getCarrera!: Sequelize.BelongsToGetAssociationMixin<Carrera>;
  setCarrera!: Sequelize.BelongsToSetAssociationMixin<Carrera, CarreraId>;
  createCarrera!: Sequelize.BelongsToCreateAssociationMixin<Carrera>;
  // Alumno belongsTo GrupoAcademico via grupoAcademicoId
  grupoAcademico!: GrupoAcademico;
  getGrupoAcademico!: Sequelize.BelongsToGetAssociationMixin<GrupoAcademico>;
  setGrupoAcademico!: Sequelize.BelongsToSetAssociationMixin<GrupoAcademico, GrupoAcademicoId>;
  createGrupoAcademico!: Sequelize.BelongsToCreateAssociationMixin<GrupoAcademico>;
  // Alumno belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Alumno belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Alumno {
    return Alumno.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    numeroCuenta: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: "alumno_numero_cuenta_key",
      field: 'numero_cuenta'
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    apellido: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    grupoAcademicoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'grupo_academico',
        key: 'id'
      },
      field: 'grupo_academico_id'
    },
    carreraId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'carrera',
        key: 'id'
      },
      field: 'carrera_id'
    },
    fechaIngreso: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'fecha_ingreso'
    },
    fechaCulminacion: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'fecha_culminacion'
    },
    telefono: {
      type: DataTypes.STRING(15),
      allowNull: true
    },
    correoElectronico: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'correo_electronico'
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
    tableName: 'alumno',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "alumno_numero_cuenta_key",
        unique: true,
        fields: [
          { name: "numero_cuenta" },
        ]
      },
      {
        name: "alumno_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
