import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Alumno, AlumnoId } from './Alumno';
import type { MateriaAsesorada, MateriaAsesoradaId } from './MateriaAsesorada';
import type { Usuario, UsuarioId } from './Usuario';

export interface AsesorAttributes {
  id: number;
  alumnoId: number;
  horarioLunes?: any[];
  horarioMartes?: any[];
  horarioMiercoles?: any[];
  horarioJueves?: any[];
  horarioViernes?: any[];
  horarioSabado?: any[];
  horarioDomingo?: any[];
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type AsesorPk = "id";
export type AsesorId = Asesor[AsesorPk];
export type AsesorOptionalAttributes = "horarioLunes" | "horarioMartes" | "horarioMiercoles" | "horarioJueves" | "horarioViernes" | "horarioSabado" | "horarioDomingo" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type AsesorCreationAttributes = Optional<AsesorAttributes, AsesorOptionalAttributes>;

export class Asesor extends Model<AsesorAttributes, AsesorCreationAttributes> implements AsesorAttributes {
  id!: number;
  alumnoId!: number;
  horarioLunes?: any[];
  horarioMartes?: any[];
  horarioMiercoles?: any[];
  horarioJueves?: any[];
  horarioViernes?: any[];
  horarioSabado?: any[];
  horarioDomingo?: any[];
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Asesor belongsTo Alumno via alumnoId
  alumno!: Alumno;
  getAlumno!: Sequelize.BelongsToGetAssociationMixin<Alumno>;
  setAlumno!: Sequelize.BelongsToSetAssociationMixin<Alumno, AlumnoId>;
  createAlumno!: Sequelize.BelongsToCreateAssociationMixin<Alumno>;
  // Asesor hasMany MateriaAsesorada via asesorId
  materiaAsesoradas!: MateriaAsesorada[];
  getMateriaAsesoradas!: Sequelize.HasManyGetAssociationsMixin<MateriaAsesorada>;
  setMateriaAsesoradas!: Sequelize.HasManySetAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  addMateriaAsesorada!: Sequelize.HasManyAddAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  addMateriaAsesoradas!: Sequelize.HasManyAddAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  createMateriaAsesorada!: Sequelize.HasManyCreateAssociationMixin<MateriaAsesorada>;
  removeMateriaAsesorada!: Sequelize.HasManyRemoveAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  removeMateriaAsesoradas!: Sequelize.HasManyRemoveAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  hasMateriaAsesorada!: Sequelize.HasManyHasAssociationMixin<MateriaAsesorada, MateriaAsesoradaId>;
  hasMateriaAsesoradas!: Sequelize.HasManyHasAssociationsMixin<MateriaAsesorada, MateriaAsesoradaId>;
  countMateriaAsesoradas!: Sequelize.HasManyCountAssociationsMixin;
  // Asesor belongsTo Usuario via id
  idUsuario!: Usuario;
  getIdUsuario!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setIdUsuario!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createIdUsuario!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Asesor belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Asesor belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Asesor {
    return Asesor.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'usuario',
        key: 'id'
      }
    },
    alumnoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'alumno',
        key: 'id'
      },
      unique: "asesor_alumno_id_key",
      field: 'alumno_id'
    },
    horarioLunes: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_lunes'
    },
    horarioMartes: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_martes'
    },
    horarioMiercoles: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_miercoles'
    },
    horarioJueves: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_jueves'
    },
    horarioViernes: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_viernes'
    },
    horarioSabado: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_sabado'
    },
    horarioDomingo: {
      type: DataTypes.RANGE(DataTypes.DATE),
      allowNull: true,
      field: 'horario_domingo'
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
    tableName: 'asesor',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "asesor_alumno_id_key",
        unique: true,
        fields: [
          { name: "alumno_id" },
        ]
      },
      {
        name: "asesor_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
