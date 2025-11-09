import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Brand attributes
export interface BrandAttributes {
  id: number;
  name: string;
  description?: string | null;
  website?: string | null;
  logo?: string | null;
  status: string;
  order: number;
  is_featured: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Brand creation attributes
export interface BrandCreationAttributes extends Optional<BrandAttributes, 'id' | 'status' | 'order' | 'is_featured'> {}

// Brand model
class Brand extends Model<BrandAttributes, BrandCreationAttributes> implements BrandAttributes {
  public id!: number;
  public name!: string;
  public description!: string | null;
  public website!: string | null;
  public logo!: string | null;
  public status!: string;
  public order!: number;
  public is_featured!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for brands yet
    // Future: Brand.hasMany(models.Product, { foreignKey: 'brand_id' });
  }
}

Brand.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(191),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT('medium'),
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    logo: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    order: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    is_featured: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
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
    modelName: 'Brand',
    tableName: 'ec_brands',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'ec_brands_status_index',
        fields: ['status']
      },
      {
        name: 'ec_brands_is_featured_index',
        fields: ['is_featured']
      },
      {
        name: 'ec_brands_order_index',
        fields: ['order']
      }
    ]
  }
);

export default Brand;