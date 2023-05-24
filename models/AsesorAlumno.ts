import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId } from './MateriaAsesoradaAlumno';
import type { Usuario, UsuarioId } from './Usuario';

export interface AsesorAlumnoAttributes {
  id: number;
  alumnoId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type AsesorAlumnoPk = "id";
export type AsesorAlumnoId = AsesorAlumno[AsesorAlumnoPk];
export type AsesorAlumnoOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type AsesorAlumnoCreationAttributes = Optional<AsesorAlumnoAttributes, AsesorAlumnoOptionalAttributes>;

export class AsesorAlumno extends Model<AsesorAlumnoAttributes, AsesorAlumnoCreationAttributes> implements AsesorAlumnoAttributes {
  id!: number;
  alumnoId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // AsesorAlumno belongsTo Alumno via alumnoId
  alumno!: Alumno;
  getAlumno!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setAlumno!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createAlumno!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
  // AsesorAlumno hasMany MateriaAsesoradaAlumno via alumnoAsesorId
  materiaAsesoradaAlumnos!: MateriaAsesoradaAlumno[];
  getMateriaAsesoradaAlumnos!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesoradaAlumno>;
  setMateriaAsesoradaAlumnos!: Sequelize.HasManySetAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  addMateriaAsesoradaAlumno!: Sequelize.HasManyAddAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  addMateriaAsesoradaAlumnos!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  createMateriaAsesoradaAlumno!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesoradaAlumno>;
  removeMateriaAsesoradaAlumno!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  removeMateriaAsesoradaAlumnos!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  hasMateriaAsesoradaAlumno!: Sequelize.HasManyHasAssociationMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  hasMateriaAsesoradaAlumnos!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesoradaAlumno, MateriaAsesoradaAlumnoId>;
  countMateriaAsesoradaAlumnos!: Sequelize.HasManyCountAssociationsMixin;
  // AsesorAlumno belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // AsesorAlumno belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof AsesorAlumno {
    return AsesorAlumno.init({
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
    tableName: 'AsesorAlumno',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "AsesorAlumno_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
