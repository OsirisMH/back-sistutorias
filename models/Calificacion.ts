import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface CalificacionAttributes {
  id: number;
  valor: number;
  alumnoId: number;
  materiaId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type CalificacionPk = "id";
export type CalificacionId = Calificacion[CalificacionPk];
export type CalificacionOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type CalificacionCreationAttributes = Optional<CalificacionAttributes, CalificacionOptionalAttributes>;

export class Calificacion extends Model<CalificacionAttributes, CalificacionCreationAttributes> implements CalificacionAttributes {
  id!: number;
  valor!: number;
  alumnoId!: number;
  materiaId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // Calificacion belongsTo Alumno via alumnoId
  alumno!: Alumno;
  getAlumno!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setAlumno!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createAlumno!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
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
        model: 'Alumno',
        key: 'id'
      },
      field: 'alumnoID'
    },
    materiaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Materia',
        key: 'id'
      },
      field: 'materiaID'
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
    tableName: 'Calificacion',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "Calificacion_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
