import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Testimonial attributes
export interface TestimonialAttributes {
  id: number;
  name: string;
  content: string;
  image?: string | null;
  company?: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Testimonial creation attributes
export interface TestimonialCreationAttributes extends Optional<TestimonialAttributes, 'id' | 'status'> {}

// Testimonial model
class Testimonial extends Model<TestimonialAttributes, TestimonialCreationAttributes> implements TestimonialAttributes {
  public id!: number;
  public name!: string;
  public content!: string;
  public image!: string | null;
  public company!: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for testimonials
  }
}

Testimonial.init(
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
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    company: {
      type: DataTypes.STRING(120),
      allowNull: true,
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
    modelName: 'Testimonial',
    tableName: 'testimonials',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Testimonial;