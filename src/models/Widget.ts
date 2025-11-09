import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Widget attributes
export interface WidgetAttributes {
  id: number;
  widget_id: string;
  sidebar_id: string;
  theme: string;
  position: number;
  data: string | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Widget creation attributes
export interface WidgetCreationAttributes extends Optional<WidgetAttributes, 'id'> {}

// Widget model
class Widget extends Model<WidgetAttributes, WidgetCreationAttributes> implements WidgetAttributes {
  public id!: number;
  public widget_id!: string;
  public sidebar_id!: string;
  public theme!: string;
  public position!: number;
  public data!: string | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // No associations for widgets
  }
}

Widget.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    widget_id: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    sidebar_id: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    theme: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    position: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    data: {
      type: DataTypes.TEXT,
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
    modelName: 'Widget',
    tableName: 'widgets',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Widget;