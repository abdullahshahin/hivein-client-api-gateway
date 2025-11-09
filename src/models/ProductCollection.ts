import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductCollection attributes
export interface ProductCollectionAttributes {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  status: string;
  is_featured: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductCollection creation attributes
export interface ProductCollectionCreationAttributes extends Optional<ProductCollectionAttributes, 'id'> {}

// ProductCollection model
class ProductCollection extends Model<ProductCollectionAttributes, ProductCollectionCreationAttributes> implements ProductCollectionAttributes {
  public id!: number;
  public name!: string;
  public slug!: string;
  public description?: string | null;
  public image?: string | null;
  public status!: string;
  public is_featured!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Association methods for products
  public getProducts!: () => Promise<any[]>;
  public setProducts!: (products: number[]) => Promise<void>;
  public addProduct!: (productId: number) => Promise<void>;
  public removeProduct!: (productId: number) => Promise<void>;

  // Define associations
  public static associate(models: any): void {
    // ProductCollection belongs to many Products
    ProductCollection.belongsToMany(models.Product, {
      through: models.ProductCollectionProduct,
      foreignKey: 'product_collection_id',
      otherKey: 'product_id',
      as: 'products'
    });
  }
}

ProductCollection.init(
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
    slug: {
      type: DataTypes.STRING(191),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(400),
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    is_featured: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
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
    modelName: 'ProductCollection',
    tableName: 'ec_product_collections',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default ProductCollection;