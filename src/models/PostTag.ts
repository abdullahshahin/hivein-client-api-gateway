import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for PostTag attributes
export interface PostTagAttributes {
  tag_id: number;
  post_id: number;
}

// PostTag junction model
class PostTag extends Model<PostTagAttributes> implements PostTagAttributes {
  public tag_id!: number;
  public post_id!: number;

  // Define associations if needed
  public static associate(models: any): void {
    // This is a junction table, associations are defined in the main models
  }
}

PostTag.init(
  {
    tag_id: {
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
    modelName: 'PostTag',
    tableName: 'post_tags',
    timestamps: false,
    indexes: [
      {
        name: 'post_tags_tag_id_index',
        fields: ['tag_id']
      },
      {
        name: 'post_tags_post_id_index',
        fields: ['post_id']
      }
    ]
  }
);

export default PostTag;