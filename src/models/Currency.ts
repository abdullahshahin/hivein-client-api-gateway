import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Currency attributes
export interface CurrencyAttributes {
  id: number;
  title: string;
  symbol: string;
  is_prefix_symbol: number;
  decimals?: number;
  order?: number;
  is_default: boolean;
  exchange_rate: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Currency creation attributes
export interface CurrencyCreationAttributes extends Optional<CurrencyAttributes, 'id' | 'is_prefix_symbol' | 'decimals' | 'order' | 'is_default' | 'exchange_rate'> {}

// Currency model
class Currency extends Model<CurrencyAttributes, CurrencyCreationAttributes> implements CurrencyAttributes {
  public id!: number;
  public title!: string;
  public symbol!: string;
  public is_prefix_symbol!: number;
  public decimals!: number;
  public order!: number;
  public is_default!: boolean;
  public exchange_rate!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for currencies yet
    // Future: Currency.hasMany(models.Order, { foreignKey: 'currency_id' });
  }
}

Currency.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(191),
      allowNull: false,
    },
    symbol: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    is_prefix_symbol: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    decimals: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: true,
      defaultValue: 0,
    },
    order: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
      defaultValue: 0,
    },
    is_default: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    exchange_rate: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      defaultValue: 1,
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
    modelName: 'Currency',
    tableName: 'ec_currencies',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'ec_currencies_is_default_index',
        fields: ['is_default']
      },
      {
        name: 'ec_currencies_order_index',
        fields: ['order']
      }
    ]
  }
);

export default Currency;