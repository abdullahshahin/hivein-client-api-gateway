import { ProductVariation, ProductVariationItem, Product, ProductAttribute } from '../models';
import { ProductVariationAttributes, ProductVariationCreationAttributes } from '../models/ProductVariation';
import { ProductVariationItemAttributes, ProductVariationItemCreationAttributes } from '../models/ProductVariationItem';
import { ProductVariationResponse, ProductVariationItemResponse, QueryOptions } from '../types';

class ProductVariationService {
  /**
   * Get all product variations with optional filtering
   */
  async getAllVariations(options?: QueryOptions): Promise<ProductVariationResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const variations = await ProductVariation.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        },
        {
          model: Product,
          as: 'configurableProduct',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        },
        {
          model: ProductVariationItem,
          as: 'variationItems',
          include: [
            {
              model: ProductAttribute,
              as: 'attribute',
              attributes: ['id', 'title', 'slug', 'color', 'image']
            }
          ]
        }
      ],
      order: [['id', 'ASC']]
    });

    return variations.map(variation => variation.get({ plain: true }));
  }

  /**
   * Get variations by configurable product ID
   */
  async getVariationsByProduct(configurableProductId: number, options?: QueryOptions): Promise<ProductVariationResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const variations = await ProductVariation.findAll({
      where: { configurable_product_id: configurableProductId },
      offset: (page - 1) * limit,
      limit,
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'quantity', 'stock_status']
        },
        {
          model: ProductVariationItem,
          as: 'variationItems',
          include: [
            {
              model: ProductAttribute,
              as: 'attribute',
              attributes: ['id', 'title', 'slug', 'color', 'image']
            }
          ]
        }
      ],
      order: [['is_default', 'DESC'], ['id', 'ASC']]
    });

    return variations.map(variation => variation.get({ plain: true }));
  }

  /**
   * Get variation by ID
   */
  async getVariationById(id: number): Promise<ProductVariationResponse | null> {
    const variation = await ProductVariation.findByPk(id, {
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'quantity', 'stock_status']
        },
        {
          model: Product,
          as: 'configurableProduct',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        },
        {
          model: ProductVariationItem,
          as: 'variationItems',
          include: [
            {
              model: ProductAttribute,
              as: 'attribute',
              attributes: ['id', 'title', 'slug', 'color', 'image']
            }
          ]
        }
      ]
    });

    if (!variation) return null;
    
    return variation.get({ plain: true });
  }

  /**
   * Create a new variation
   */
  async createVariation(data: ProductVariationCreationAttributes): Promise<ProductVariationResponse> {
    const variation = await ProductVariation.create(data);
    
    return variation.get({ plain: true });
  }

  /**
   * Update an existing variation
   */
  async updateVariation(id: number, data: Partial<ProductVariationAttributes>): Promise<ProductVariationResponse | null> {
    const variation = await ProductVariation.findByPk(id);
    
    if (!variation) return null;
    
    await variation.update(data);
    
    return variation.get({ plain: true });
  }

  /**
   * Delete a variation
   */
  async deleteVariation(id: number): Promise<boolean> {
    const variation = await ProductVariation.findByPk(id);
    
    if (!variation) return false;
    
    // Delete all variation items first
    await ProductVariationItem.destroy({
      where: { variation_id: id }
    });
    
    await variation.destroy();
    
    return true;
  }

  /**
   * Create variation item
   */
  async createVariationItem(data: ProductVariationItemCreationAttributes): Promise<ProductVariationItemResponse> {
    const item = await ProductVariationItem.create(data);
    
    return item.get({ plain: true });
  }

  /**
   * Update variation items for a variation
   */
  async updateVariationItems(variationId: number, attributeIds: number[]): Promise<boolean> {
    // First, delete all existing variation items
    await ProductVariationItem.destroy({
      where: { variation_id: variationId }
    });

    // Then create new variation items
    if (attributeIds.length > 0) {
      const variationItems = attributeIds.map(attributeId => ({
        variation_id: variationId,
        attribute_id: attributeId
      }));

      await ProductVariationItem.bulkCreate(variationItems);
    }

    return true;
  }

  /**
   * Set default variation for a configurable product
   */
  async setDefaultVariation(configurableProductId: number, variationId: number): Promise<boolean> {
    // First, unset all default variations for this configurable product
    await ProductVariation.update(
      { is_default: 0 },
      { where: { configurable_product_id: configurableProductId } }
    );

    // Then set the specified variation as default
    const result = await ProductVariation.update(
      { is_default: 1 },
      { where: { id: variationId, configurable_product_id: configurableProductId } }
    );

    return result[0] > 0;
  }

  /**
   * Get default variation for a configurable product
   */
  async getDefaultVariation(configurableProductId: number): Promise<ProductVariationResponse | null> {
    const variation = await ProductVariation.findOne({
      where: { 
        configurable_product_id: configurableProductId,
        is_default: 1 
      },
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'quantity', 'stock_status']
        },
        {
          model: ProductVariationItem,
          as: 'variationItems',
          include: [
            {
              model: ProductAttribute,
              as: 'attribute',
              attributes: ['id', 'title', 'slug', 'color', 'image']
            }
          ]
        }
      ]
    });

    if (!variation) return null;
    
    return variation.get({ plain: true });
  }

  /**
   * Delete all variations for a configurable product
   */
  async deleteVariationsByProduct(configurableProductId: number): Promise<boolean> {
    // First get all variation IDs for this product
    const variations = await ProductVariation.findAll({
      where: { configurable_product_id: configurableProductId },
      attributes: ['id']
    });

    const variationIds = variations.map(v => v.id);

    if (variationIds.length > 0) {
      // Delete all variation items for these variations
      await ProductVariationItem.destroy({
        where: { variation_id: variationIds }
      });

      // Then delete the variations
      await ProductVariation.destroy({
        where: { configurable_product_id: configurableProductId }
      });
    }

    return true;
  }
}

export default new ProductVariationService();