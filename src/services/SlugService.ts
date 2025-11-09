import { Slug } from '../models';
import { SlugAttributes, SlugCreationAttributes } from '../models/Slug';
import { SlugResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';
import { slugify } from '../utils/helpers';

class SlugService {
  /**
   * Get all slugs with optional filtering
   */
  async getAllSlugs(options?: QueryOptions): Promise<SlugResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const slugs = await Slug.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'key', 'reference_id', 'reference_type', 'prefix'],
      order: [['id', 'ASC']]
    });

    return slugs.map(slug => slug.get({ plain: true }));
  }

  /**
   * Get slug by ID
   */
  async getSlugById(id: number): Promise<SlugResponse | null> {
    const slug = await Slug.findByPk(id, {
      attributes: ['id', 'key', 'reference_id', 'reference_type', 'prefix']
    });

    if (!slug) return null;
    
    return slug.get({ plain: true });
  }

  /**
   * Get slug by key
   */
  async getSlugByKey(key: string, prefix: string = ''): Promise<SlugResponse | null> {
    const slug = await Slug.findOne({
      where: { 
        key,
        ...(prefix ? { prefix } : {})
      },
      attributes: ['id', 'key', 'reference_id', 'reference_type', 'prefix']
    });

    if (!slug) return null;
    
    return slug.get({ plain: true });
  }

  /**
   * Get slug by reference
   */
  async getSlugByReference(referenceId: number, referenceType: string): Promise<SlugResponse | null> {
    const slug = await Slug.findOne({
      where: { 
        reference_id: referenceId,
        reference_type: referenceType
      },
      attributes: ['id', 'key', 'reference_id', 'reference_type', 'prefix']
    });

    if (!slug) return null;
    
    return slug.get({ plain: true });
  }

  /**
   * Create a new slug
   */
  async createSlug(data: SlugCreationAttributes): Promise<SlugResponse> {
    // If key is not provided, generate it from the name or some other field
    if (!data.key && data.reference_type === 'name') {
      // This is just an example, you'd need to fetch the actual name from the reference
      data.key = slugify('example-name');
    }
    
    // Check if slug key already exists and make it unique if needed
    const slugExists = await this.getSlugByKey(data.key, data.prefix);
    if (slugExists) {
      // Append a counter to make it unique
      let counter = 1;
      let newKey = `${data.key}-${counter}`;
      
      while (await this.getSlugByKey(newKey, data.prefix)) {
        counter++;
        newKey = `${data.key}-${counter}`;
      }
      
      data.key = newKey;
    }
    
    const slug = await Slug.create(data);
    
    const result = slug.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing slug
   */
  async updateSlug(id: number, data: Partial<SlugAttributes>): Promise<SlugResponse | null> {
    const slug = await Slug.findByPk(id);
    
    if (!slug) return null;
    
    // If key is being changed, check for uniqueness
    if (data.key && data.key !== slug.key) {
      const slugExists = await this.getSlugByKey(data.key, data.prefix || slug.prefix);
      if (slugExists && slugExists.id !== id) {
        // Append a counter to make it unique
        let counter = 1;
        let newKey = `${data.key}-${counter}`;
        
        while (await this.getSlugByKey(newKey, data.prefix || slug.prefix)) {
          counter++;
          newKey = `${data.key}-${counter}`;
        }
        
        data.key = newKey;
      }
    }
    
    await slug.update(data);
    
    const result = slug.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a slug
   */
  async deleteSlug(id: number): Promise<boolean> {
    const slug = await Slug.findByPk(id);
    
    if (!slug) return false;
    
    await slug.destroy();
    
    return true;
  }

  /**
   * Delete slugs by reference
   */
  async deleteSlugsByReference(referenceId: number, referenceType: string): Promise<boolean> {
    const result = await Slug.destroy({
      where: {
        reference_id: referenceId,
        reference_type: referenceType
      }
    });
    
    return result > 0;
  }

  /**
   * Search slugs by key or prefix
   */
  async searchSlugs(query: string): Promise<SlugResponse[]> {
    const slugs = await Slug.findAll({
      where: {
        [Op.or]: [
          { key: { [Op.like]: `%${query}%` } },
          { prefix: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'key', 'reference_id', 'reference_type', 'prefix']
    });

    return slugs.map(slug => slug.get({ plain: true }));
  }
}

export default new SlugService();