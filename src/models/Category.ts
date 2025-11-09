import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Category attributes
export interface CategoryAttributes {
  id: number;
  name: string;
  parent_id: number;
  description: string | null;
  status: string;
  author_id: number | null;
  author_type: string;
  icon: string | null;
  order: number;
  is_featured: number;
  is_default: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Category creation attributes
export interface CategoryCreationAttributes extends Optional<CategoryAttributes, 'id'> {}

// Category model
class Category extends Model<CategoryAttributes, CategoryCreationAttributes> implements CategoryAttributes {
  public id!: number;
  public name!: string;
  public parent_id!: number;
  public description!: string | null;
  public status!: string;
  public author_id!: number | null;
  public author_type!: string;
  public icon!: string | null;
  public order!: number;
  public is_featured!: number;
  public is_default!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // Self-referencing association for parent-child relationship
    Category.belongsTo(Category, { 
      foreignKey: 'parent_id', 
      as: 'parent',
      constraints: false // Allows for root categories (parent_id = 0)
    });
    
    Category.hasMany(Category, { 
      foreignKey: 'parent_id', 
      as: 'children',
      constraints: false // Allows for root categories (parent_id = 0)
    });
  }
}

Category.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    parent_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    description: {
      type: DataTypes.STRING(400),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    author_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    author_type: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: 'Botble\\ACL\\Models\\User',
    },
    icon: {
      type: DataTypes.STRING(60),
      allowNull: true,
    },
    order: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
    is_featured: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
    is_default: {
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
    modelName: 'Category',
    tableName: 'categories',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Category;