import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Calificacion, CalificacionId } from './Calificacion';
import type { Carrera, CarreraId } from './Carrera';
import type { MateriaAsesorada, MateriaAsesoradaId } from './MateriaAsesorada';
import type { MateriaMaestro, MateriaMaestroId } from './MateriaMaestro';
import type { Usuario, UsuarioId } from './Usuario';

export interface MateriaAttributes {
  id: number;
  nombre: string;
  carreraId: number;
  grado: number;
  habilitado: boolean;
  usuarioRegistroId: number;
  usuarioModificacionId?: number;
  fechaRegistro: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;
}

export type MateriaPk = "id";
export type MateriaId = Materia[MateriaPk];
export type MateriaOptionalAttributes = "id" | "habilitado" | "usuarioModificacionId" | "fechaRegistro" | "fechaModificacion" | "borradoLogico";
export type MateriaCreationAttributes = Optional<MateriaAttributes, MateriaOptionalAttributes>;

export class Materia extends Model<MateriaAttributes, MateriaCreationAttributes> implements MateriaAttributes {
  id!: number;
  nombre!: string;
  carreraId!: number;
  grado!: number;
  habilitado!: boolean;
  usuarioRegistroId!: number;
  usuarioModificacionId?: number;
  fechaRegistro!: Date;
  fechaModificacion?: Date;
  borradoLogico?: Date;

  // Materia belongsTo Carrera via carreraId
  carrera!: Carrera;
  getCarrera!: Sequelize.BelongsToGetAssociationMixin<Carrera>;
  setCarrera!: Sequelize.BelongsToSetAssociationMixin<Carrera, CarreraId>;
  createCarrera!: Sequelize.BelongsToCreateAssociationMixin<Carrera>;
  // Materia hasMany Calificacion via materiaId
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
  // Materia hasMany MateriaAsesorada via materiaId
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
  // Materia hasMany MateriaMaestro via materiaId
  materiaMaestros!: MateriaMaestro[];
  getMateriaMaestros!: Sequelize.HasManyGetAssociationsMixin<MateriaMaestro>;
  setMateriaMaestros!: Sequelize.HasManySetAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  addMateriaMaestro!: Sequelize.HasManyAddAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  addMateriaMaestros!: Sequelize.HasManyAddAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  createMateriaMaestro!: Sequelize.HasManyCreateAssociationMixin<MateriaMaestro>;
  removeMateriaMaestro!: Sequelize.HasManyRemoveAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  removeMateriaMaestros!: Sequelize.HasManyRemoveAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  hasMateriaMaestro!: Sequelize.HasManyHasAssociationMixin<MateriaMaestro, MateriaMaestroId>;
  hasMateriaMaestros!: Sequelize.HasManyHasAssociationsMixin<MateriaMaestro, MateriaMaestroId>;
  countMateriaMaestros!: Sequelize.HasManyCountAssociationsMixin;
  // Materia belongsTo Usuario via usuarioModificacionId
  usuarioModificacion!: Usuario;
  getUsuarioModificacion!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioModificacion!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioModificacion!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;
  // Materia belongsTo Usuario via usuarioRegistroId
  usuarioRegistro!: Usuario;
  getUsuarioRegistro!: Sequelize.BelongsToGetAssociationMixin<Usuario>;
  setUsuarioRegistro!: Sequelize.BelongsToSetAssociationMixin<Usuario, UsuarioId>;
  createUsuarioRegistro!: Sequelize.BelongsToCreateAssociationMixin<Usuario>;

  static initModel(sequelize: Sequelize.Sequelize): typeof Materia {
    return Materia.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false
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
    grado: {
      type: DataTypes.INTEGER,
      allowNull: false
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
    tableName: 'materia',
    schema: 'administracion',
    timestamps: true,
    paranoid: true,
    createdAt: 'fechaRegistro',
    updatedAt: 'fechaModificacion',
    deletedAt: 'borradoLogico',
    indexes: [
      {
        name: "materia_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
  }
}
