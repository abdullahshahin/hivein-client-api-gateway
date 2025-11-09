import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductLabel attributes
export interface ProductLabelAttributes {
  id: number;
  name: string;
  color?: string | null;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductLabel creation attributes
export interface ProductLabelCreationAttributes extends Optional<ProductLabelAttributes, 'id'> {}

// ProductLabel model
class ProductLabel extends Model<ProductLabelAttributes, ProductLabelCreationAttributes> implements ProductLabelAttributes {
  public id!: number;
  public name!: string;
  public color?: string | null;
  public status!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Associatetion methods for Label
  public setProducts!: (Products: number[]) => Promise<void>;
  public getProducts!: () => Promise<any[]>;
  public addProduct!: (ProductId: number) => Promise<void>;
  public removeProduct!: (ProductId: number) => Promise<void>;

  // Define associations
  public static associate(models: any): void {
    // ProductLabel belongs to many Products
    ProductLabel.belongsToMany(models.Product, {
      through: models.ProductLabelProduct,
      foreignKey: 'product_label_id',
      otherKey: 'product_id',
      as: 'products'
    });
  }
}

ProductLabel.init(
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
    color: {
      type: DataTypes.STRING(120),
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
    modelName: 'ProductLabel',
    tableName: 'ec_product_labels',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default ProductLabel;