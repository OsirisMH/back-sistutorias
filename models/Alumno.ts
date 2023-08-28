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
  numerocuenta: string;
  nombre: string;
  apellido: string;
  grupoAcademicoId: number;
  carreraId: number;
  anioIngreso: number;
  anioCulminacion: number;
  telefono?: string;
  correo?: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
  nombreCompleto?: string;
}

export type AlumnoPk = "id";
export type AlumnoId = Alumno[AlumnoPk];
export type AlumnoOptionalAttributes = "id" | "telefono" | "correo" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type AlumnoCreationAttributes = Optional<AlumnoAttributes, AlumnoOptionalAttributes>;

export class Alumno extends Model<AlumnoAttributes, AlumnoCreationAttributes> implements AlumnoAttributes {
  id!: number;
  numerocuenta!: string;
  nombre!: string;
  apellido!: string;
  grupoAcademicoId!: number;
  carreraId!: number;
  anioIngreso!: number;
  anioCulminacion!: number;
  telefono?: string;
  correo?: string;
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
    numerocuenta: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: "alumno_numerocuenta_key"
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
    anioIngreso: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      field: 'anio_ingreso'
    },
    anioCulminacion: {
      type: DataTypes.SMALLINT,
      allowNull: false,
      field: 'anio_culminacion'
    },
    telefono: {
      type: DataTypes.STRING(15),
      allowNull: true
    },
    correo: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: "alumno_correo_key"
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
    },
    nombreCompleto: {
      type: DataTypes.VIRTUAL,
      get() {
        return `${this.nombre} ${this.apellido}`;
      }
    }
  }, {
    sequelize,
    tableName: 'alumno',
    schema: 'administracion',
    hasTrigger: true,
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "alumno_correo_key",
        unique: true,
        fields: [
          { name: "correo" },
        ]
      },
      {
        name: "alumno_numerocuenta_key",
        unique: true,
        fields: [
          { name: "numerocuenta" },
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
