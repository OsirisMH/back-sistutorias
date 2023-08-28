import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { Maestro, MaestroId } from './Maestro';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface CalificacionAttributes {
  id: number;
  valor: number;
  alumnoId: number;
  materiaId: number;
  maestroId: number;
  tipoExamen: string;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type CalificacionPk = "id";
export type CalificacionId = Calificacion[CalificacionPk];
export type CalificacionOptionalAttributes = "id" | "tipoExamen" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type CalificacionCreationAttributes = Optional<CalificacionAttributes, CalificacionOptionalAttributes>;

export class Calificacion extends Model<CalificacionAttributes, CalificacionCreationAttributes> implements CalificacionAttributes {
  id!: number;
  valor!: number;
  alumnoId!: number;
  materiaId!: number;
  maestroId!: number;
  tipoExamen!: string;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Calificacion belongsTo Alumno via alumnoId
  alumno!: Alumno;
  getAlumno!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setAlumno!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createAlumno!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
  // Calificacion belongsTo Maestro via maestroId
  maestro!: Maestro;
  getMaestro!: Sequelize.BelongsToGetAssociationMixin<Maestro>;
  setMaestro!: Sequelize.BelongsToSetAssociationMixin<Maestro, MaestroId>;
  createMaestro!: Sequelize.BelongsToCreateAssociationMixin<Maestro>;
  // Calificacion belongsTo Materia via materiaId
  materium!: Materia;
  getMaterium!: Sequelize.BelongsToGetAssociationMixin<Materia>;
  setMaterium!: Sequelize.BelongsToSetAssociationMixin<Materia, MateriaId>;
  createMaterium!: Sequelize.BelongsToCreateAssociationMixin<Materia>;
  // Calificacion belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Calificacion belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Calificacion {
    return Calificacion.init({
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    valor: {
      type: DataTypes.DECIMAL,
      allowNull: false
    },
    alumnoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'alumno',
        key: 'id'
      },
      field: 'alumno_id'
    },
    materiaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'materia',
        key: 'id'
      },
      field: 'materia_id'
    },
    maestroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'maestro',
        key: 'id'
      },
      field: 'maestro_id'
    },
    tipoExamen: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: "ORDINARIO",
      field: 'tipo_examen'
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
    }
  }, {
    sequelize,
    tableName: 'calificacion',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "calificacion_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
