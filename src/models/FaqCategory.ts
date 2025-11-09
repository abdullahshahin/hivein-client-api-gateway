import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for FaqCategory attributes
export interface FaqCategoryAttributes {
  id: number;
  name: string;
  order: number;
  status: string;
  description: string | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for FaqCategory creation attributes
export interface FaqCategoryCreationAttributes extends Optional<FaqCategoryAttributes, 'id'> {}

// FaqCategory model
class FaqCategory extends Model<FaqCategoryAttributes, FaqCategoryCreationAttributes> implements FaqCategoryAttributes {
  public id!: number;
  public name!: string;
  public order!: number;
  public status!: string;
  public description!: string | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    if (models.Faq) {
      FaqCategory.hasMany(models.Faq, {
        foreignKey: 'category_id',
        as: 'faqs'
      });
    }
  }
}

FaqCategory.init(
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
    order: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    description: {
      type: DataTypes.STRING(300),
      allowNull: true,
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
    modelName: 'FaqCategory',
    tableName: 'faq_categories',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default FaqCategory;