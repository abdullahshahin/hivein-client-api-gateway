import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for SimpleSlider attributes
export interface SimpleSliderAttributes {
  id: number;
  name: string;
  key: string;
  description: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for SimpleSlider creation attributes
export interface SimpleSliderCreationAttributes extends Optional<SimpleSliderAttributes, 'id'> {}

// SimpleSlider model
class SimpleSlider extends Model<SimpleSliderAttributes, SimpleSliderCreationAttributes> implements SimpleSliderAttributes {
  public id!: number;
  public name!: string;
  public key!: string;
  public description!: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    if (models.SimpleSliderItem) {
      SimpleSlider.hasMany(models.SimpleSliderItem, {
        foreignKey: 'simple_slider_id',
        as: 'items'
      });
    }
  }
}

SimpleSlider.init(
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
    key: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(255),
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
    modelName: 'SimpleSlider',
    tableName: 'simple_sliders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default SimpleSlider;