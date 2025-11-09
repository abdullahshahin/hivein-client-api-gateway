import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Team attributes
export interface TeamAttributes {
  id: number;
  name: string;
  photo?: string | null;
  title?: string | null;
  location?: string | null;
  socials?: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
  content?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  website?: string | null;
  description?: string | null;
}

// Interface for Team creation attributes
export interface TeamCreationAttributes extends Optional<TeamAttributes, 'id' | 'status'> {}

// Team model
class Team extends Model<TeamAttributes, TeamCreationAttributes> implements TeamAttributes {
  public id!: number;
  public name!: string;
  public photo!: string | null;
  public title!: string | null;
  public location!: string | null;
  public socials!: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
  public content!: string | null;
  public phone!: string | null;
  public email!: string | null;
  public address!: string | null;
  public website!: string | null;
  public description!: string | null;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for teams
  }
}

Team.init(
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
    photo: {
      type: DataTypes.STRING(191),
      allowNull: true,
    },
    title: {
      type: DataTypes.STRING(191),
      allowNull: true,
    },
    location: {
      type: DataTypes.STRING(191),
      allowNull: true,
    },
    socials: {
      type: DataTypes.STRING(191),
      allowNull: true,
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
    content: {
      type: DataTypes.TEXT('long'),
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(15),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    address: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    description: {
      type: DataTypes.STRING(400),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Team',
    tableName: 'teams',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Team;