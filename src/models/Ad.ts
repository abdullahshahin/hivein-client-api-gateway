import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Ad attributes
export interface AdAttributes {
  id: number;
  name: string;
  expired_at?: Date | null;
  location?: string | null;
  key: string;
  image?: string | null;
  url?: string | null;
  clicked: number;
  order: number;
  status: string;
  created_at?: Date;
  updated_at?: Date;
  open_in_new_tab: boolean;
  tablet_image?: string | null;
  mobile_image?: string | null;
}

// Interface for Ad creation attributes
export interface AdCreationAttributes extends Optional<AdAttributes, 'id' | 'clicked' | 'order' | 'status' | 'open_in_new_tab'> {}

// Ad model
class Ad extends Model<AdAttributes, AdCreationAttributes> implements AdAttributes {
  public id!: number;
  public name!: string;
  public expired_at!: Date | null;
  public location!: string | null;
  public key!: string;
  public image!: string | null;
  public url!: string | null;
  public clicked!: number;
  public order!: number;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
  public open_in_new_tab!: boolean;
  public tablet_image!: string | null;
  public mobile_image!: string | null;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for ads
  }
}

Ad.init(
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
    expired_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    location: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    key: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    url: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    clicked: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: 0,
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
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
    open_in_new_tab: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    tablet_image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    mobile_image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Ad',
    tableName: 'ads',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'ads_key_unique',
        unique: true,
        fields: ['key']
      },
      {
        name: 'ads_status_index',
        fields: ['status']
      },
      {
        name: 'ads_location_index',
        fields: ['location']
      }
    ]
  }
);

export default Ad;