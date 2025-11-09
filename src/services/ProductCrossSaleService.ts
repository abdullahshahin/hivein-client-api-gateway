import { ProductCrossSaleRelation, Product } from '../models';
import { ProductCrossSaleRelationAttributes } from '../models/ProductCrossSaleRelation';
import { ProductCrossSaleRelationResponse, QueryOptions } from '../types';

class ProductCrossSaleService {
  /**
   * Get all cross-sale relations with optional filtering
   */
  async getAllCrossSales(options?: QueryOptions): Promise<ProductCrossSaleRelationResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const relations = await ProductCrossSaleRelation.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      include: [
        {
          model: Product,
          as: 'fromProduct',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        },
        {
          model: Product,
          as: 'toProduct',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        }
      ],
      order: [['from_product_id', 'ASC']]
    });

    return relations.map(relation => relation.get({ plain: true }));
  }

  /**
   * Get cross-sale relations for a specific product
   */
  async getCrossSalesByProduct(productId: number, options?: QueryOptions): Promise<ProductCrossSaleRelationResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const relations = await ProductCrossSaleRelation.findAll({
      where: { from_product_id: productId },
      offset: (page - 1) * limit,
      limit,
      include: [
        {
          model: Product,
          as: 'toProduct',
          attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'status']
        }
      ],
      order: [['to_product_id', 'ASC']]
    });

    return relations.map(relation => relation.get({ plain: true }));
  }

  /**
   * Create a new cross-sale relation
   */
  async createCrossSale(data: ProductCrossSaleRelationAttributes): Promise<ProductCrossSaleRelationResponse> {
    const relation = await ProductCrossSaleRelation.create(data);
    
    return relation.get({ plain: true });
  }

  /**
   * Update an existing cross-sale relation
   */
  async updateCrossSale(
    fromProductId: number, 
    toProductId: number, 
    data: Partial<ProductCrossSaleRelationAttributes>
  ): Promise<ProductCrossSaleRelationResponse | null> {
    const relation = await ProductCrossSaleRelation.findOne({
      where: { 
        from_product_id: fromProductId,
        to_product_id: toProductId 
      }
    });
    
    if (!relation) return null;
    
    await relation.update(data);
    
    return relation.get({ plain: true });
  }

  /**
   * Delete a cross-sale relation
   */
  async deleteCrossSale(fromProductId: number, toProductId: number): Promise<boolean> {
    const relation = await ProductCrossSaleRelation.findOne({
      where: { 
        from_product_id: fromProductId,
        to_product_id: toProductId 
      }
    });
    
    if (!relation) return false;
    
    await relation.destroy();
    
    return true;
  }

  /**
   * Delete all cross-sale relations for a product
   */
  async deleteCrossSalesByProduct(productId: number): Promise<boolean> {
    const result = await ProductCrossSaleRelation.destroy({
      where: { from_product_id: productId }
    });
    
    return result > 0;
  }

  /**
   * Bulk update cross-sale relations for a product
   */
  async updateProductCrossSales(
    fromProductId: number, 
    relations: Array<{
      to_product_id: number;
      is_variant?: number;
      price?: number;
      price_type?: string;
      apply_to_all_variations?: number;
    }>
  ): Promise<boolean> {
    // First, delete all existing relations for this product
    await ProductCrossSaleRelation.destroy({
      where: { from_product_id: fromProductId }
    });

    // Then create new relations
    if (relations.length > 0) {
      const crossSaleData = relations.map(relation => ({
        from_product_id: fromProductId,
        to_product_id: relation.to_product_id,
        is_variant: relation.is_variant || 0,
        price: relation.price || 0.00,
        price_type: relation.price_type || 'fixed',
        apply_to_all_variations: relation.apply_to_all_variations || 1
      }));

      await ProductCrossSaleRelation.bulkCreate(crossSaleData);
    }

    return true;
  }

  /**
   * Get cross-sale relation by product IDs
   */
  async getCrossSaleByProducts(fromProductId: number, toProductId: number): Promise<ProductCrossSaleRelationResponse | null> {
    const relation = await ProductCrossSaleRelation.findOne({
      where: { 
        from_product_id: fromProductId,
        to_product_id: toProductId 
      },
      include: [
        {
          model: Product,
          as: 'fromProduct',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        },
        {
          model: Product,
          as: 'toProduct',
          attributes: ['id', 'name', 'sku', 'price', 'image']
        }
      ]
    });

    if (!relation) return null;
    
    return relation.get({ plain: true });
  }
}

export default new ProductCrossSaleService();