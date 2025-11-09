import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for MediaFolder attributes
export interface MediaFolderAttributes {
  id: number;
  user_id: number;
  name: string | null;
  color: string | null;
  slug: string | null;
  parent_id: number;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
}

// Interface for MediaFolder creation attributes
export interface MediaFolderCreationAttributes extends Optional<MediaFolderAttributes, 'id'> {}

// MediaFolder model
class MediaFolder extends Model<MediaFolderAttributes, MediaFolderCreationAttributes> implements MediaFolderAttributes {
  public id!: number;
  public user_id!: number;
  public name!: string | null;
  public color!: string | null;
  public slug!: string | null;
  public parent_id!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
  public readonly deleted_at!: Date;

  // Define associations
  public static associate(models: any): void {
    if (models.MediaFile) {
      MediaFolder.hasMany(models.MediaFile, {
        foreignKey: 'folder_id',
        as: 'files'
      });
    }
    // Self-referential associations for hierarchical structure
    MediaFolder.hasMany(MediaFolder, {
      foreignKey: 'parent_id',
      as: 'children'
    });
    MediaFolder.belongsTo(MediaFolder, {
      foreignKey: 'parent_id',
      as: 'parent'
    });
  }
}

MediaFolder.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    color: {
      type: DataTypes.STRING(250),
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    parent_id: {
      type: DataTypes.BIGINT.UNSIGNED,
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
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'MediaFolder',
    tableName: 'media_folders',
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
  }
);

export default MediaFolder;