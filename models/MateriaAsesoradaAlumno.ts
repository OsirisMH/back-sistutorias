import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { AsesorAlumno, AsesorAlumnoId } from './AsesorAlumno';
import type { Materia, MateriaId } from './Materia';
import type { Usuario, UsuarioId } from './Usuario';

export interface MateriaAsesoradaAlumnoAttributes {
  id: number;
  alumnoAsesorId: number;
  materiaId: number;
  activo: boolean;
  estatus: boolean;
  usuarioRegistroId: number;
  fechaRegistro: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;
}

export type MateriaAsesoradaAlumnoPk = "id";
export type MateriaAsesoradaAlumnoId = MateriaAsesoradaAlumno[MateriaAsesoradaAlumnoPk];
export type MateriaAsesoradaAlumnoOptionalAttributes = "id" | "activo" | "estatus" | "fechaRegistro" | "usuarioModificacionId" | "fechaModificacion";
export type MateriaAsesoradaAlumnoCreationAttributes = Optional<MateriaAsesoradaAlumnoAttributes, MateriaAsesoradaAlumnoOptionalAttributes>;

export class MateriaAsesoradaAlumno extends Model<MateriaAsesoradaAlumnoAttributes, MateriaAsesoradaAlumnoCreationAttributes> implements MateriaAsesoradaAlumnoAttributes {
  id!: number;
  alumnoAsesorId!: number;
  materiaId!: number;
  activo!: boolean;
  estatus!: boolean;
  usuarioRegistroId!: number;
  fechaRegistro!: Date;
  usuarioModificacionId?: number;
  fechaModificacion?: Date;

  // MateriaAsesoradaAlumno belongsTo AsesorAlumno via alumnoAsesorId
  alumnoAsesor!: AsesorAlumno;
  getAlumnoAsesor!: Sequelize.BelongsToGetAssociationMixin<AsesorAlumno>;
  setAlumnoAsesor!: Sequelize.BelongsToSetAssociationMixin<AsesorAlumno, AsesorAlumnoId>;
  createAlumnoAsesor!: Sequelize.BelongsToCreateAssociationMixin<AsesorAlumno>;
  // MateriaAsesoradaAlumno belongsTo Materia via materiaId
  materium!: Materia;
  getMaterium!: Sequelize.BelongsToGetAssociationMixin<Materia>;
  setMaterium!: Sequelize.BelongsToSetAssociationMixin<Materia, MateriaId>;
  createMaterium!: Sequelize.BelongsToCreateAssociationMixin<Materia>;
  // MateriaAsesoradaAlumno belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // MateriaAsesoradaAlumno belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof MateriaAsesoradaAlumno {
    return MateriaAsesoradaAlumno.init({
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    alumnoAsesorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'AsesorAlumno',
        key: 'id'
      },
      field: 'alumnoAsesorID'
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
    tableName: 'MateriaAsesoradaAlumno',
    schema: 'administracion',
    timestamps: false,
    indexes: [
      {
        name: "MateriaAsesoradaAlumno_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
