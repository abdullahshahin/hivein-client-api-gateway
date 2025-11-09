import { Brand } from '../models';
import { BrandAttributes, BrandCreationAttributes } from '../models/Brand';
import { BrandResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class BrandService {
  /**
   * Get all brands with optional filtering
   */
  async getAllBrands(options?: QueryOptions): Promise<BrandResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const brands = await Brand.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'website', 'logo', 'status', 'order', 'is_featured'
      ],
      order: [['order', 'ASC'], ['name', 'ASC']]
    });

    return brands.map(brand => brand.get({ plain: true }));
  }

  /**
   * Get brand by ID
   */
  async getBrandById(id: number): Promise<BrandResponse | null> {
    const brand = await Brand.findByPk(id, {
      attributes: [
        'id', 'name', 'description', 'website', 'logo', 'status', 'order', 'is_featured'
      ]
    });

    if (!brand) return null;
    
    return brand.get({ plain: true });
  }

  /**
   * Get featured brands
   */
  async getFeaturedBrands(): Promise<BrandResponse[]> {
    const brands = await Brand.findAll({
      where: { 
        is_featured: 1,
        status: 'published'
      },
      attributes: [
        'id', 'name', 'description', 'website', 'logo', 'status', 'order', 'is_featured'
      ],
      order: [['order', 'ASC'], ['name', 'ASC']]
    });

    return brands.map(brand => brand.get({ plain: true }));
  }

  /**
   * Get published brands
   */
  async getPublishedBrands(): Promise<BrandResponse[]> {
    const brands = await Brand.findAll({
      where: { status: 'published' },
      attributes: [
        'id', 'name', 'description', 'website', 'logo', 'status', 'order', 'is_featured'
      ],
      order: [['order', 'ASC'], ['name', 'ASC']]
    });

    return brands.map(brand => brand.get({ plain: true }));
  }

  /**
   * Create a new brand
   */
  async createBrand(data: BrandCreationAttributes): Promise<BrandResponse> {
    // Check if brand name already exists
    const existingBrand = await Brand.findOne({
      where: { name: data.name }
    });
    
    if (existingBrand) {
      throw new Error('Brand with this name already exists');
    }
    
    const brand = await Brand.create(data);
    
    const result = brand.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing brand
   */
  async updateBrand(id: number, data: Partial<BrandAttributes>): Promise<BrandResponse | null> {
    const brand = await Brand.findByPk(id);
    
    if (!brand) return null;
    
    // If name is being changed, check for uniqueness
    if (data.name && data.name !== brand.name) {
      const existingBrand = await Brand.findOne({
        where: { name: data.name }
      });
      
      if (existingBrand && existingBrand.id !== id) {
        throw new Error('Brand with this name already exists');
      }
    }
    
    await brand.update(data);
    
    const result = brand.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a brand
   */
  async deleteBrand(id: number): Promise<boolean> {
    const brand = await Brand.findByPk(id);
    
    if (!brand) return false;
    
    await brand.destroy();
    
    return true;
  }

  /**
   * Search brands by name or description
   */
  async searchBrands(query: string): Promise<BrandResponse[]> {
    const brands = await Brand.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } },
          { website: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: [
        'id', 'name', 'description', 'website', 'logo', 'status', 'order', 'is_featured'
      ],
      order: [['order', 'ASC'], ['name', 'ASC']]
    });

    return brands.map(brand => brand.get({ plain: true }));
  }

  /**
   * Update brand order
   */
  async updateBrandOrder(id: number, newOrder: number): Promise<BrandResponse | null> {
    const brand = await Brand.findByPk(id);
    
    if (!brand) return null;
    
    await brand.update({ order: newOrder });
    
    const result = brand.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Toggle brand featured status
   */
  async toggleFeaturedStatus(id: number): Promise<BrandResponse | null> {
    const brand = await Brand.findByPk(id);
    
    if (!brand) return null;
    
    await brand.update({ is_featured: brand.is_featured ? 0 : 1 });
    
    const result = brand.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }
}

export default new BrandService();