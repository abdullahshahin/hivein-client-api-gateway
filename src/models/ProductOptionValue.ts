import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductOptionValue attributes
export interface ProductOptionValueAttributes {
  id: number;
  option_id: number;
  option_value?: string | null;
  affect_price?: number | null;
  order: number;
  affect_type: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductOptionValue creation attributes
export interface ProductOptionValueCreationAttributes extends Optional<ProductOptionValueAttributes, 'id'> {}

// ProductOptionValue model
class ProductOptionValue extends Model<ProductOptionValueAttributes, ProductOptionValueCreationAttributes> implements ProductOptionValueAttributes {
  public id!: number;
  public option_id!: number;
  public option_value?: string | null;
  public affect_price?: number | null;
  public order!: number;
  public affect_type!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // ProductOptionValue belongs to ProductOption
    ProductOptionValue.belongsTo(models.ProductOption, {
      foreignKey: 'option_id',
      as: 'option'
    });
  }
}

ProductOptionValue.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    option_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      comment: 'option id',
    },
    option_value: {
      type: DataTypes.TEXT('tiny'),
      allowNull: true,
      comment: 'option value',
    },
    affect_price: {
      type: DataTypes.DOUBLE,
      allowNull: true,
      comment: 'value of price of this option affect',
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 9999,
    },
    affect_type: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
      comment: '0. fixed 1. percent',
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
    modelName: 'ProductOptionValue',
    tableName: 'ec_option_value',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default ProductOptionValue;