import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Post attributes
export interface PostAttributes {
  id: number;
  name: string;
  description?: string | null;
  content?: string | null;
  status: string;
  author_id?: number | null;
  author_type: string;
  is_featured: number;
  image?: string | null;
  views: number;
  format_type?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Post creation attributes
export interface PostCreationAttributes extends Optional<PostAttributes, 'id' | 'status' | 'author_type' | 'is_featured' | 'views'> {}

// Post model
class Post extends Model<PostAttributes, PostCreationAttributes> implements PostAttributes {
  public id!: number;
  public name!: string;
  public description!: string | null;
  public content!: string | null;
  public status!: string;
  public author_id!: number | null;
  public author_type!: string;
  public is_featured!: number;
  public image!: string | null;
  public views!: number;
  public format_type!: string | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // Many-to-many with Tags through PostTag
    if (models.Tag && models.PostTag) {
      Post.belongsToMany(models.Tag, {
        through: models.PostTag,
        foreignKey: 'post_id',
        otherKey: 'tag_id',
        as: 'tags'
      });
    }

    // Many-to-many with Categories through PostCategory
    if (models.Category && models.PostCategory) {
      Post.belongsToMany(models.Category, {
        through: models.PostCategory,
        foreignKey: 'post_id',
        otherKey: 'category_id',
        as: 'categories'
      });
    }
  }
}

Post.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(400),
      allowNull: true,
    },
    content: {
      type: DataTypes.TEXT('long'),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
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
    is_featured: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    views: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    format_type: {
      type: DataTypes.STRING(30),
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
    modelName: 'Post',
    tableName: 'posts',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'posts_status_index',
        fields: ['status']
      },
      {
        name: 'posts_author_id_index',
        fields: ['author_id']
      },
      {
        name: 'posts_author_type_index',
        fields: ['author_type']
      },
      {
        name: 'posts_created_at_index',
        fields: ['created_at']
      }
    ]
  }
);

export default Post;