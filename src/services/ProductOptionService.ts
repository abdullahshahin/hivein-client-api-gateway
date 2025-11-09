import { ProductOption, ProductOptionValue, Product } from '../models';
import { ProductOptionAttributes, ProductOptionCreationAttributes } from '../models/ProductOption';
import { ProductOptionValueAttributes, ProductOptionValueCreationAttributes } from '../models/ProductOptionValue';
import { ProductOptionResponse, ProductOptionValueResponse, QueryOptions } from '../types';

class ProductOptionService {
  /**
   * Get all product options with optional filtering
   */
  async getAllOptions(options?: QueryOptions): Promise<ProductOptionResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const productOptions = await ProductOption.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'sku']
        },
        {
          model: ProductOptionValue,
          as: 'optionValues',
          attributes: ['id', 'option_value', 'affect_price', 'order', 'affect_type']
        }
      ],
      order: [['product_id', 'ASC'], ['order', 'ASC']]
    });

    return productOptions.map(option => {
      const result = option.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      return result;
    });
  }

  /**
   * Get options by product ID
   */
  async getOptionsByProduct(productId: number): Promise<ProductOptionResponse[]> {
    const productOptions = await ProductOption.findAll({
      where: { product_id: productId },
      include: [
        {
          model: ProductOptionValue,
          as: 'optionValues',
          attributes: ['id', 'option_value', 'affect_price', 'order', 'affect_type'],
          order: [['order', 'ASC']]
        }
      ],
      order: [['order', 'ASC']]
    });

    return productOptions.map(option => {
      const result = option.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      if (result.optionValues) {
        result.optionValues = result.optionValues.map((value: any) => {
          delete value.created_at;
          delete value.updated_at;
          return value;
        });
      }
      return result;
    });
  }

  /**
   * Get option by ID
   */
  async getOptionById(id: number): Promise<ProductOptionResponse | null> {
    const option = await ProductOption.findByPk(id, {
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'sku']
        },
        {
          model: ProductOptionValue,
          as: 'optionValues',
          attributes: ['id', 'option_value', 'affect_price', 'order', 'affect_type'],
          order: [['order', 'ASC']]
        }
      ]
    });

    if (!option) return null;
    
    const result = option.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    if (result.optionValues) {
      result.optionValues = result.optionValues.map((value: any) => {
        delete value.created_at;
        delete value.updated_at;
        return value;
      });
    }
    
    return result;
  }

  /**
   * Create a new option
   */
  async createOption(data: ProductOptionCreationAttributes): Promise<ProductOptionResponse> {
    const option = await ProductOption.create(data);
    
    const result = option.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing option
   */
  async updateOption(id: number, data: Partial<ProductOptionAttributes>): Promise<ProductOptionResponse | null> {
    const option = await ProductOption.findByPk(id);
    
    if (!option) return null;
    
    await option.update(data);
    
    const result = option.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete an option
   */
  async deleteOption(id: number): Promise<boolean> {
    const option = await ProductOption.findByPk(id);
    
    if (!option) return false;
    
    // Delete all option values first
    await ProductOptionValue.destroy({
      where: { option_id: id }
    });
    
    await option.destroy();
    
    return true;
  }

  /**
   * Get option value by ID
   */
  async getOptionValueById(id: number): Promise<ProductOptionValueResponse | null> {
    const optionValue = await ProductOptionValue.findByPk(id, {
      include: [
        {
          model: ProductOption,
          as: 'option',
          attributes: ['id', 'name', 'option_type', 'product_id']
        }
      ]
    });

    if (!optionValue) return null;
    
    const result = optionValue.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Create a new option value
   */
  async createOptionValue(data: ProductOptionValueCreationAttributes): Promise<ProductOptionValueResponse> {
    const optionValue = await ProductOptionValue.create(data);
    
    const result = optionValue.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing option value
   */
  async updateOptionValue(id: number, data: Partial<ProductOptionValueAttributes>): Promise<ProductOptionValueResponse | null> {
    const optionValue = await ProductOptionValue.findByPk(id);
    
    if (!optionValue) return null;
    
    await optionValue.update(data);
    
    const result = optionValue.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete an option value
   */
  async deleteOptionValue(id: number): Promise<boolean> {
    const optionValue = await ProductOptionValue.findByPk(id);
    
    if (!optionValue) return false;
    
    await optionValue.destroy();
    
    return true;
  }

  /**
   * Bulk create option values for an option
   */
  async createOptionValues(optionId: number, values: Array<{
    option_value: string;
    affect_price?: number;
    order?: number;
    affect_type?: number;
  }>): Promise<ProductOptionValueResponse[]> {
    const optionValues = values.map(value => ({
      option_id: optionId,
      option_value: value.option_value,
      affect_price: value.affect_price || 0,
      order: value.order || 9999,
      affect_type: value.affect_type || 0
    }));

    const createdValues = await ProductOptionValue.bulkCreate(optionValues);
    
    return createdValues.map(value => {
      const result = value.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      return result;
    });
  }

  /**
   * Update option positions
   */
  async updateOptionPositions(positions: Array<{ id: number; order: number }>): Promise<boolean> {
    try {
      for (const position of positions) {
        await ProductOption.update(
          { order: position.order },
          { where: { id: position.id } }
        );
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Update option value positions
   */
  async updateOptionValuePositions(positions: Array<{ id: number; order: number }>): Promise<boolean> {
    try {
      for (const position of positions) {
        await ProductOptionValue.update(
          { order: position.order },
          { where: { id: position.id } }
        );
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Delete all options for a product
   */
  async deleteOptionsByProduct(productId: number): Promise<boolean> {
    // First get all option IDs for this product
    const options = await ProductOption.findAll({
      where: { product_id: productId },
      attributes: ['id']
    });

    const optionIds = options.map(o => o.id);

    if (optionIds.length > 0) {
      // Delete all option values for these options
      await ProductOptionValue.destroy({
        where: { option_id: optionIds }
      });

      // Then delete the options
      await ProductOption.destroy({
        where: { product_id: productId }
      });
    }

    return true;
  }
}

export default new ProductOptionService();