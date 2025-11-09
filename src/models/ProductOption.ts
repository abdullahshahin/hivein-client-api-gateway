import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import ProductOptionValue  from './ProductOptionValue'

// Interface for ProductOption attributes
export interface ProductOptionAttributes {
  id: number;
  name: string;
  option_type?: string | null;
  product_id: number;
  order: number;
  required: number;
  optionValues?: ProductOptionValue[];
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductOption creation attributes
export interface ProductOptionCreationAttributes extends Optional<ProductOptionAttributes, 'id'> {}

// ProductOption model
class ProductOption extends Model<ProductOptionAttributes, ProductOptionCreationAttributes> implements ProductOptionAttributes {
  public id!: number;
  public name!: string;
  public option_type?: string | null;
  public product_id!: number;
  public order!: number;
  public required!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // ProductOption belongs to Product
    ProductOption.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });

    // ProductOption has many ProductOptionValues
    ProductOption.hasMany(models.ProductOptionValue, {
      foreignKey: 'option_id',
      as: 'optionValues'
    });
  }
}

ProductOption.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(191),
      allowNull: false,
      comment: 'Name of options',
    },
    option_type: {
      type: DataTypes.STRING(191),
      allowNull: true,
      comment: 'option type',
    },
    product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 9999,
    },
    required: {
      type: DataTypes.TINYINT(),
      allowNull: false,
      defaultValue: 0,
      comment: 'Checked if this option is required',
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
    modelName: 'ProductOption',
    tableName: 'ec_options',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default ProductOption;