import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Setting attributes
export interface SettingAttributes {
  id: number;
  key: string;
  value: string | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Setting creation attributes
export interface SettingCreationAttributes extends Optional<SettingAttributes, 'id'> {}

// Setting model
class Setting extends Model<SettingAttributes, SettingCreationAttributes> implements SettingAttributes {
  public id!: number;
  public key!: string;
  public value!: string | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // No associations for settings
  }
}

Setting.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    key: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    value: {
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
  },
  {
    sequelize,
    modelName: 'Setting',
    tableName: 'settings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'settings_key_unique',
        unique: true,
        fields: ['key']
      }
    ]
  }
);

export default Setting;