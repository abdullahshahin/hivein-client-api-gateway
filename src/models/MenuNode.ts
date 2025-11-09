import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for MenuNode attributes
export interface MenuNodeAttributes {
  id: number;
  menu_id: number;
  parent_id: number;
  reference_id: number | null;
  reference_type: string | null;
  url: string | null;
  icon_font: string | null;
  position: number;
  title: string | null;
  css_class: string | null;
  target: string;
  has_child: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for MenuNode creation attributes
export interface MenuNodeCreationAttributes extends Optional<MenuNodeAttributes, 'id'> {}

// MenuNode model
class MenuNode extends Model<MenuNodeAttributes, MenuNodeCreationAttributes> implements MenuNodeAttributes {
  public id!: number;
  public menu_id!: number;
  public parent_id!: number;
  public reference_id!: number | null;
  public reference_type!: string | null;
  public url!: string | null;
  public icon_font!: string | null;
  public position!: number;
  public title!: string | null;
  public css_class!: string | null;
  public target!: string;
  public has_child!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    MenuNode.belongsTo(models.Menu, { 
      foreignKey: 'menu_id',
      as: 'menu'
    });
    
    // Self-referencing association for parent-child relationship
    MenuNode.belongsTo(MenuNode, { 
      foreignKey: 'parent_id', 
      as: 'parent',
      constraints: false // Allows for root nodes (parent_id = 0)
    });
    
    MenuNode.hasMany(MenuNode, { 
      foreignKey: 'parent_id', 
      as: 'children',
      constraints: false // Allows for root nodes (parent_id = 0)
    });
  }
}

MenuNode.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    menu_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    parent_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    reference_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    reference_type: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    url: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    icon_font: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    position: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    title: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    css_class: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    target: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: '_self',
    },
    has_child: {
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
    modelName: 'MenuNode',
    tableName: 'menu_nodes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default MenuNode;