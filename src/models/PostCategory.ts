import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for PostCategory attributes
export interface PostCategoryAttributes {
  category_id: number;
  post_id: number;
}

// PostCategory junction model
class PostCategory extends Model<PostCategoryAttributes> implements PostCategoryAttributes {
  public category_id!: number;
  public post_id!: number;

  // Define associations if needed
  public static associate(models: any): void {
    // This is a junction table, associations are defined in the main models
  }
}

PostCategory.init(
  {
    category_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
    post_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'PostCategory',
    tableName: 'post_categories',
    timestamps: false,
    indexes: [
      {
        name: 'post_categories_category_id_index',
        fields: ['category_id']
      },
      {
        name: 'post_categories_post_id_index',
        fields: ['post_id']
      }
    ]
  }
);

export default PostCategory;