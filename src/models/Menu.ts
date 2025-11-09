import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Menu attributes
export interface MenuAttributes {
  id: number;
  name: string;
  slug: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Menu creation attributes
export interface MenuCreationAttributes extends Optional<MenuAttributes, 'id'> {}

// Menu model
class Menu extends Model<MenuAttributes, MenuCreationAttributes> implements MenuAttributes {
  public id!: number;
  public name!: string;
  public slug!: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    Menu.hasMany(models.MenuNode, { 
      foreignKey: 'menu_id', 
      as: 'nodes' 
    });
  }
}

Menu.init(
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
    slug: {
      type: DataTypes.STRING(120),
      allowNull: true,
      unique: true,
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
    modelName: 'Menu',
    tableName: 'menus',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Menu;