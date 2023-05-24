import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { AsesorAlumno, AsesorAlumnoId } from './AsesorAlumno';
import type { AsesorMaestro, AsesorMaestroId } from './AsesorMaestro';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { Carrera, CarreraId } from './Carrera';
import type { DetalleAlumno, DetalleAlumnoId } from './DetalleAlumno';
import type { Usuario, UsuarioId } from './Usuario';

export interface AlumnoAttributes {
  id: number;
  carreraId: number;
  numerocuenta: string;
  nombre: string;
  generacion: string;
  telefono: string;
  correo: string;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type AlumnoPk = "id";
export type AlumnoId = Alumno[AlumnoPk];
export type AlumnoOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type AlumnoCreationAttributes = Optional<AlumnoAttributes, AlumnoOptionalAttributes>;

export class Alumno extends Model<AlumnoAttributes, AlumnoCreationAttributes> implements AlumnoAttributes {
  id!: number;
  carreraId!: number;
  numerocuenta!: string;
  nombre!: string;
  generacion!: string;
  telefono!: string;
  correo!: string;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // Alumno hasMany AsesorAlumno via alumnoId
  asesorAlumnos!: AsesorAlumno[];
  getAsesorAlumnos!: Sequelize.HasManyGetAssociationsMixin<AsesorAlumno>;
  setAsesorAlumnos!: Sequelize.HasManySetAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  addAsesorAlumno!: Sequelize.HasManyAddAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  addAsesorAlumnos!: Sequelize.HasManyAddAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  createAsesorAlumno!: Sequelize.HasManyCreateAssociationMixin<AsesorAlumno>;
  removeAsesorAlumno!: Sequelize.HasManyRemoveAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  removeAsesorAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  hasAsesorAlumno!: Sequelize.HasManyHasAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  hasAsesorAlumnos!: Sequelize.HasManyHasAssociationsMixin<AsesorAlumno, AsesorAlumnoId>;
  countAsesorAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Alumno hasMany AsesorMaestro via maestroId
  asesorMaestros!: AsesorMaestro[];
  getAsesorMaestros!: Sequelize.HasManyGetAssociationsMixin<AsesorMaestro>;
  setAsesorMaestros!: Sequelize.HasManySetAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  addAsesorMaestro!: Sequelize.HasManyAddAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  addAsesorMaestros!: Sequelize.HasManyAddAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  createAsesorMaestro!: Sequelize.HasManyCreateAssociationMixin<AsesorMaestro>;
  removeAsesorMaestro!: Sequelize.HasManyRemoveAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  removeAsesorMaestros!: Sequelize.HasManyRemoveAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  hasAsesorMaestro!: Sequelize.HasManyHasAssociationMixin<AsesorMaestro, AsesorMaestroId>;
  hasAsesorMaestros!: Sequelize.HasManyHasAssociationsMixin<AsesorMaestro, AsesorMaestroId>;
  countAsesorMaestros!: Sequelize.HasManyCountAssociationsMixin;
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
  // Alumno hasMany DetalleAlumno via alumnoId
  detalleAlumnos!: DetalleAlumno[];
  getDetalleAlumnos!: Sequelize.HasManyGetAssociationsMixin<DetalleAlumno>;
  setDetalleAlumnos!: Sequelize.HasManySetAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  addDetalleAlumno!: Sequelize.HasManyAddAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  addDetalleAlumnos!: Sequelize.HasManyAddAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  createDetalleAlumno!: Sequelize.HasManyCreateAssociationMixin<DetalleAlumno>;
  removeDetalleAlumno!: Sequelize.HasManyRemoveAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  removeDetalleAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  hasDetalleAlumno!: Sequelize.HasManyHasAssociationMixin<DetalleAlumno, DetalleAlumnoId>;
  hasDetalleAlumnos!: Sequelize.HasManyHasAssociationsMixin<DetalleAlumno, DetalleAlumnoId>;
  countDetalleAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // Alumno hasMany Usuario via alumnoAsesorId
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
    carreraId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Carrera',
        key: 'id'
      },
      field: 'carreraID'
    },
    numerocuenta: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    generacion: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    telefono: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    correo: {
      type: DataTypes.STRING(100),
      allowNull: false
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
    tableName: 'Alumno',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Alumno_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
