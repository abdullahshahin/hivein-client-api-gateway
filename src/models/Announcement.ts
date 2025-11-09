import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Announcement attributes
export interface AnnouncementAttributes {
  id: number;
  name: string;
  content: string;
  has_action: boolean;
  action_label?: string | null;
  action_url?: string | null;
  action_open_new_tab: boolean;
  dismissible: boolean;
  start_date?: Date | null;
  end_date?: Date | null;
  is_active: boolean;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Announcement creation attributes
export interface AnnouncementCreationAttributes extends Optional<AnnouncementAttributes, 'id' | 'has_action' | 'action_open_new_tab' | 'dismissible' | 'is_active'> {}

// Announcement model
class Announcement extends Model<AnnouncementAttributes, AnnouncementCreationAttributes> implements AnnouncementAttributes {
  public id!: number;
  public name!: string;
  public content!: string;
  public has_action!: boolean;
  public action_label!: string | null;
  public action_url!: string | null;
  public action_open_new_tab!: boolean;
  public dismissible!: boolean;
  public start_date!: Date | null;
  public end_date!: Date | null;
  public is_active!: boolean;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for announcements
  }
}

Announcement.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(191),
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    has_action: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    action_label: {
      type: DataTypes.STRING(60),
      allowNull: true,
    },
    action_url: {
      type: DataTypes.STRING(400),
      allowNull: true,
    },
    action_open_new_tab: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    dismissible: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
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
    modelName: 'Announcement',
    tableName: 'announcements',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'announcements_is_active_index',
        fields: ['is_active']
      },
      {
        name: 'announcements_start_date_index',
        fields: ['start_date']
      },
      {
        name: 'announcements_end_date_index',
        fields: ['end_date']
      }
    ]
  }
);

export default Announcement;