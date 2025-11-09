import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for MediaFile attributes
export interface MediaFileAttributes {
  id: number;
  user_id: number;
  name: string;
  alt: string | null;
  folder_id: number;
  mime_type: string;
  size: number;
  url: string;
  options: string | null;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
}

// Interface for MediaFile creation attributes
export interface MediaFileCreationAttributes extends Optional<MediaFileAttributes, 'id'> {}

// MediaFile model
class MediaFile extends Model<MediaFileAttributes, MediaFileCreationAttributes> implements MediaFileAttributes {
  public id!: number;
  public user_id!: number;
  public name!: string;
  public alt!: string | null;
  public folder_id!: number;
  public mime_type!: string;
  public size!: number;
  public url!: string;
  public options!: string | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
  public readonly deleted_at!: Date;

  // Define associations
  public static associate(models: any): void {
    if (models.MediaFolder) {
      MediaFile.belongsTo(models.MediaFolder, {
        foreignKey: 'folder_id',
        as: 'folder'
      });
    }
    if (models.MediaSetting) {
      MediaFile.hasMany(models.MediaSetting, {
        foreignKey: 'media_id',
        as: 'settings'
      });
    }
  }
}

MediaFile.init(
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
      allowNull: false,
    },
    alt: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    folder_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    mime_type: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    options: {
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
    deleted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'MediaFile',
    tableName: 'media_files',
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
  }
);

export default MediaFile;