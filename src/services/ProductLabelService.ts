import { ProductLabel, Product } from '../models';
import { ProductLabelAttributes, ProductLabelCreationAttributes } from '../models/ProductLabel';
import { ProductLabelResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class ProductLabelService {
  /**
   * Get all product labels with optional filtering
   */
  async getAllLabels(options?: QueryOptions): Promise<ProductLabelResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const labels = await ProductLabel.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'color', 'status'],
      order: [['id', 'ASC']]
    });

    return labels.map(label => label.get({ plain: true }));
  }

  /**
   * Get label by ID
   */
  async getLabelById(id: number): Promise<ProductLabelResponse | null> {
    const label = await ProductLabel.findByPk(id, {
      attributes: ['id', 'name', 'color', 'status']
    });

    if (!label) return null;
    
    return label.get({ plain: true });
  }

  /**
   * Get label with products
   */
  async getLabelWithProducts(id: number, options?: QueryOptions): Promise<ProductLabelResponse | null> {
    const { page = 1, limit = 10 } = options || {};
    
    const label = await ProductLabel.findByPk(id, {
      attributes: ['id', 'name', 'color', 'status'],
      include: [
        {
          model: Product,
          as: 'products',
          attributes: ['id', 'name', 'description', 'status', 'sku', 'price', 'sale_price', 'image', 'is_featured'],
          through: { attributes: [] },
          limit
        }
      ]
    });

    if (!label) return null;
    
    return label.get({ plain: true });
  }

  /**
   * Create a new label
   */
  async createLabel(data: ProductLabelCreationAttributes): Promise<ProductLabelResponse> {
    const label = await ProductLabel.create(data);
    
    const result = label.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing label
   */
  async updateLabel(id: number, data: Partial<ProductLabelAttributes>): Promise<ProductLabelResponse | null> {
    const label = await ProductLabel.findByPk(id);
    
    if (!label) return null;
    
    await label.update(data);
    
    const result = label.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a label
   */
  async deleteLabel(id: number): Promise<boolean> {
    const label = await ProductLabel.findByPk(id);
    
    if (!label) return false;
    
    await label.destroy();
    
    return true;
  }

  /**
   * Search labels by name
   */
  async searchLabels(query: string): Promise<ProductLabelResponse[]> {
    const labels = await ProductLabel.findAll({
      where: {
        name: { [Op.like]: `%${query}%` }
      },
      attributes: ['id', 'name', 'color', 'status'],
      order: [['id', 'ASC']]
    });

    return labels.map(label => label.get({ plain: true }));
  }

  /**
   * Update label products
   */
  async updateLabelProducts(labelId: number, productIds: number[]): Promise<boolean> {
    const label = await ProductLabel.findByPk(labelId);
    
    if (!label) return false;
    
    // Remove all existing product associations
    await label.setProducts([]);
    
    // Add new product associations
    if (productIds.length > 0) {
      await label.setProducts(productIds);
    }
    
    return true;
  }

  /**
   * Add product to label
   */
  async addProductToLabel(labelId: number, productId: number): Promise<boolean> {
    const label = await ProductLabel.findByPk(labelId);
    
    if (!label) return false;
    
    await label.addProduct(productId);
    
    return true;
  }

  /**
   * Remove product from label
   */
  async removeProductFromLabel(labelId: number, productId: number): Promise<boolean> {
    const label = await ProductLabel.findByPk(labelId);
    
    if (!label) return false;
    
    await label.removeProduct(productId);
    
    return true;
  }
}

export default new ProductLabelService();