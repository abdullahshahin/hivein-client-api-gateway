import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Faq attributes
export interface FaqAttributes {
  id: number;
  question: string;
  answer: string;
  category_id: number;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Faq creation attributes
export interface FaqCreationAttributes extends Optional<FaqAttributes, 'id'> {}

// Faq model
class Faq extends Model<FaqAttributes, FaqCreationAttributes> implements FaqAttributes {
  public id!: number;
  public question!: string;
  public answer!: string;
  public category_id!: number;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    if (models.FaqCategory) {
      Faq.belongsTo(models.FaqCategory, {
        foreignKey: 'category_id',
        as: 'category'
      });
    }
  }
}

Faq.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    question: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    answer: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    category_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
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
    modelName: 'Faq',
    tableName: 'faqs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Faq;