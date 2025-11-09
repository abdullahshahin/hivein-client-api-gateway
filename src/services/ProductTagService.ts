import { ProductTag, Product } from '../models';
import { ProductTagAttributes, ProductTagCreationAttributes } from '../models/ProductTag';
import { ProductTagResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class ProductTagService {
  /**
   * Get all product tags with optional filtering
   */
  async getAllTags(options?: QueryOptions): Promise<ProductTagResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const tags = await ProductTag.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'description', 'status'],
      order: [['id', 'ASC']]
    });

    return tags.map(tag => tag.get({ plain: true }));
  }

  /**
   * Get tag by ID
   */
  async getTagById(id: number): Promise<ProductTagResponse | null> {
    const tag = await ProductTag.findByPk(id, {
      attributes: ['id', 'name', 'description', 'status']
    });

    if (!tag) return null;
    
    return tag.get({ plain: true });
  }

  /**
   * Get tag with products
   */
  async getTagWithProducts(id: number, options?: QueryOptions): Promise<ProductTagResponse | null> {
    const { page = 1, limit = 10 } = options || {};
    
    const tag = await ProductTag.findByPk(id, {
      attributes: ['id', 'name', 'description', 'status'],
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

    if (!tag) return null;
    
    return tag.get({ plain: true });
  }

  /**
   * Create a new tag
   */
  async createTag(data: ProductTagCreationAttributes): Promise<ProductTagResponse> {
    const tag = await ProductTag.create(data);
    
    const result = tag.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing tag
   */
  async updateTag(id: number, data: Partial<ProductTagAttributes>): Promise<ProductTagResponse | null> {
    const tag = await ProductTag.findByPk(id);
    
    if (!tag) return null;
    
    await tag.update(data);
    
    const result = tag.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a tag
   */
  async deleteTag(id: number): Promise<boolean> {
    const tag = await ProductTag.findByPk(id);
    
    if (!tag) return false;
    
    await tag.destroy();
    
    return true;
  }

  /**
   * Search tags by name or description
   */
  async searchTags(query: string): Promise<ProductTagResponse[]> {
    const tags = await ProductTag.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'name', 'description', 'status'],
      order: [['id', 'ASC']]
    });

    return tags.map(tag => tag.get({ plain: true }));
  }

  /**
   * Update tag products
   */
  async updateTagProducts(tagId: number, productIds: number[]): Promise<boolean> {
    const tag = await ProductTag.findByPk(tagId);
    
    if (!tag) return false;
    
    // Remove all existing product associations
    await tag.setProducts([]);
    
    // Add new product associations
    if (productIds.length > 0) {
      await tag.setProducts(productIds);
    }
    
    return true;
  }

  /**
   * Add product to tag
   */
  async addProductToTag(tagId: number, productId: number): Promise<boolean> {
    const tag = await ProductTag.findByPk(tagId);
    
    if (!tag) return false;
    
    await tag.addProduct(productId);
    
    return true;
  }

  /**
   * Remove product from tag
   */
  async removeProductFromTag(tagId: number, productId: number): Promise<boolean> {
    const tag = await ProductTag.findByPk(tagId);
    
    if (!tag) return false;
    
    await tag.removeProduct(productId);
    
    return true;
  }
}

export default new ProductTagService();