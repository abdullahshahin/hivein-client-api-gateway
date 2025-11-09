import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Page attributes
export interface PageAttributes {
  id: number;
  name: string;
  content: string | null;
  user_id: number | null;
  image: string | null;
  template: string | null;
  description: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Page creation attributes
export interface PageCreationAttributes extends Optional<PageAttributes, 'id'> {}

// Page model
class Page extends Model<PageAttributes, PageCreationAttributes> implements PageAttributes {
  public id!: number;
  public name!: string;
  public content!: string | null;
  public user_id!: number | null;
  public image!: string | null;
  public template!: string | null;
  public description!: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // Example: Page.belongsTo(models.User, { foreignKey: 'user_id', as: 'author' });
  }
}

Page.init(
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
      type: DataTypes.TEXT('long'),
      allowNull: true,
    },
    user_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    template: {
      type: DataTypes.STRING(60),
      allowNull: true,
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
    modelName: 'Page',
    tableName: 'pages',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Page;