import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductTag attributes
export interface ProductTagAttributes {
  id: number;
  name: string;
  description?: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductTag creation attributes
export interface ProductTagCreationAttributes extends Optional<ProductTagAttributes, 'id'> {}

// ProductTag model
class ProductTag extends Model<ProductTagAttributes, ProductTagCreationAttributes> implements ProductTagAttributes {
  public id!: number;
  public name!: string;
  public description?: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Associatetion methods for Product
  public setProducts!: (productIds: number[]) => Promise<void>;
  public addProduct!: (productId: number) => Promise<void>;
  public removeProduct!: (productId: number) => Promise<void>;

  // Define associations
  public static associate(models: any): void {
    // ProductTag belongs to many Products
    ProductTag.belongsToMany(models.Product, {
      through: models.ProductTagProduct,
      foreignKey: 'tag_id',
      otherKey: 'product_id',
      as: 'products'
    });
  }
}

ProductTag.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(400),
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
  },
  {
    sequelize,
    modelName: 'ProductTag',
    tableName: 'ec_product_tags',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default ProductTag;