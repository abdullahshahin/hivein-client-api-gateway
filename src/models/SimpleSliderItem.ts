import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for SimpleSliderItem attributes
export interface SimpleSliderItemAttributes {
  id: number;
  simple_slider_id: number;
  title: string | null;
  image: string;
  link: string | null;
  description: string | null;
  order: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for SimpleSliderItem creation attributes
export interface SimpleSliderItemCreationAttributes extends Optional<SimpleSliderItemAttributes, 'id'> {}

// SimpleSliderItem model
class SimpleSliderItem extends Model<SimpleSliderItemAttributes, SimpleSliderItemCreationAttributes> implements SimpleSliderItemAttributes {
  public id!: number;
  public simple_slider_id!: number;
  public title!: string | null;
  public image!: string;
  public link!: string | null;
  public description!: string | null;
  public order!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    if (models.SimpleSlider) {
      SimpleSliderItem.belongsTo(models.SimpleSlider, {
        foreignKey: 'simple_slider_id',
        as: 'slider'
      });
    }
  }
}

SimpleSliderItem.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    simple_slider_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    link: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    order: {
      type: DataTypes.INTEGER.UNSIGNED,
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
    modelName: 'SimpleSliderItem',
    tableName: 'simple_slider_items',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default SimpleSliderItem;