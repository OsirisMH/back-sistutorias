import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { Usuario, UsuarioId } from './Usuario';

export interface DetalleAlumnoAttributes {
  id: number;
  alumnoId: number;
  becado: boolean;
  casaDeEstudiante: boolean;
  trabaja: boolean;
  padreDeFamilia: boolean;
  foraneo: boolean;
  condicionEspecial?: string;
  deportista: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type DetalleAlumnoPk = "id";
export type DetalleAlumnoId = DetalleAlumno[DetalleAlumnoPk];
export type DetalleAlumnoOptionalAttributes = "id" | "condicionEspecial" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type DetalleAlumnoCreationAttributes = Optional<DetalleAlumnoAttributes, DetalleAlumnoOptionalAttributes>;

export class DetalleAlumno extends Model<DetalleAlumnoAttributes, DetalleAlumnoCreationAttributes> implements DetalleAlumnoAttributes {
  id!: number;
  alumnoId!: number;
  becado!: boolean;
  casaDeEstudiante!: boolean;
  trabaja!: boolean;
  padreDeFamilia!: boolean;
  foraneo!: boolean;
  condicionEspecial?: string;
  deportista!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // DetalleAlumno belongsTo Alumno via alumnoId
  alumno!: Alumno;
  getAlumno!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setAlumno!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createAlumno!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
  // DetalleAlumno belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // DetalleAlumno belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof DetalleAlumno {
    return DetalleAlumno.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    alumnoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'alumno',
        key: 'id'
      },
      unique: "detalle_alumno_alumno_id_key",
      field: 'alumno_id'
    },
    becado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    casaDeEstudiante: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'casa_de_estudiante'
    },
    trabaja: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    padreDeFamilia: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'padre_de_familia'
    },
    foraneo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    condicionEspecial: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'condicion_especial'
    },
    deportista: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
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
    tableName: 'detalle_alumno',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "detalle_alumno_alumno_id_key",
        unique: true,
        fields: [
          { name: "alumno_id" },
        ]
      },
      {
        name: "detalle_alumno_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
