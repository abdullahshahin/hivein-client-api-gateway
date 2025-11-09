import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Slug attributes
export interface SlugAttributes {
  id: number;
  key: string;
  reference_id: number;
  reference_type: string;
  prefix: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Slug creation attributes
export interface SlugCreationAttributes extends Optional<SlugAttributes, 'id'> {}

// Slug model
class Slug extends Model<SlugAttributes, SlugCreationAttributes> implements SlugAttributes {
  public id!: number;
  public key!: string;
  public reference_id!: number;
  public reference_type!: string;
  public prefix!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // Dynamic associations are handled at runtime based on reference_type
  }
}

Slug.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    key: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    reference_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    reference_type: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    prefix: {
      type: DataTypes.STRING(120),
      allowNull: true,
      defaultValue: '',
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Slug',
    tableName: 'slugs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'slugs_reference_id_index',
        fields: ['reference_id']
      },
      {
        name: 'slugs_key_index',
        fields: ['key']
      },
      {
        name: 'slugs_prefix_index',
        fields: ['prefix']
      },
      {
        name: 'slugs_reference_index',
        fields: ['reference_id', 'reference_type']
      }
    ]
  }
);

export default Slug;