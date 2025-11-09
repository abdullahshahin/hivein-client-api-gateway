import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for MediaSetting attributes
export interface MediaSettingAttributes {
  id: number;
  key: string;
  value: string | null;
  media_id: number | null;
  user_id: number | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for MediaSetting creation attributes
export interface MediaSettingCreationAttributes extends Optional<MediaSettingAttributes, 'id'> {}

// MediaSetting model
class MediaSetting extends Model<MediaSettingAttributes, MediaSettingCreationAttributes> implements MediaSettingAttributes {
  public id!: number;
  public key!: string;
  public value!: string | null;
  public media_id!: number | null;
  public user_id!: number | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    if (models.MediaFile) {
      MediaSetting.belongsTo(models.MediaFile, {
        foreignKey: 'media_id',
        as: 'media'
      });
    }
  }
}

MediaSetting.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    key: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    value: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    media_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    user_id: {
      type: DataTypes.BIGINT.UNSIGNED,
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
    modelName: 'MediaSetting',
    tableName: 'media_settings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default MediaSetting;