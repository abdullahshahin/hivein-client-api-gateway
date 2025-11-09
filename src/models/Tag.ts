import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Tag attributes
export interface TagAttributes {
  id: number;
  name: string;
  author_id?: number | null;
  author_type: string;
  description?: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Tag creation attributes
export interface TagCreationAttributes extends Optional<TagAttributes, 'id' | 'author_type' | 'status'> {}

// Tag model
class Tag extends Model<TagAttributes, TagCreationAttributes> implements TagAttributes {
  public id!: number;
  public name!: string;
  public author_id!: number | null;
  public author_type!: string;
  public description!: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // Many-to-many with Posts through PostTag
    if (models.Post && models.PostTag) {
      Tag.belongsToMany(models.Post, {
        through: models.PostTag,
        foreignKey: 'tag_id',
        otherKey: 'post_id',
        as: 'posts'
      });
    }
  }
}

Tag.init(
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
    author_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    author_type: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: 'Botble\\ACL\\Models\\User',
    },
    description: {
      type: DataTypes.STRING(400),
      allowNull: true,
      defaultValue: '',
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
    modelName: 'Tag',
    tableName: 'tags',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Tag;