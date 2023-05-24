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
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type DetalleAlumnoPk = "id";
export type DetalleAlumnoId = DetalleAlumno[DetalleAlumnoPk];
export type DetalleAlumnoOptionalAttributes = "id" | "condicionEspecial" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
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
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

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
        model: 'Alumno',
        key: 'id'
      },
      field: 'alumnoID'
    },
    becado: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    casaDeEstudiante: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    trabaja: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    padreDeFamilia: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    foraneo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    condicionEspecial: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    deportista: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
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
    tableName: 'DetalleAlumno',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "DetalleAlumno_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
