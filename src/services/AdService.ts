import { Ad } from '../models';
import { AdAttributes, AdCreationAttributes } from '../models/Ad';
import { AdResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class AdService {
  /**
   * Get all ads with optional filtering
   */
  async getAllAds(options?: QueryOptions): Promise<AdResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const ads = await Ad.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'expired_at', 'location', 'key', 'image', 'url', 
        'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return ads.map(ad => ad.get({ plain: true }));
  }

  /**
   * Get ad by ID
   */
  async getAdById(id: number): Promise<AdResponse | null> {
    const ad = await Ad.findByPk(id, {
      attributes: [
        'id', 'name', 'expired_at', 'location', 'key', 'image', 'url', 
        'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
      ]
    });

    if (!ad) return null;
    
    return ad.get({ plain: true });
  }

  /**
   * Get ad by key
   */
  async getAdByKey(key: string): Promise<AdResponse | null> {
    const ad = await Ad.findOne({
      where: { key },
      attributes: [
        'id', 'name', 'expired_at', 'location', 'key', 'image', 'url', 
        'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
      ]
    });

    if (!ad) return null;
    
    return ad.get({ plain: true });
  }

  /**
   * Get ads by location
   */
  async getAdsByLocation(location: string): Promise<AdResponse[]> {
    const ads = await Ad.findAll({
      where: { 
        location,
        status: 'published'
      },
      attributes: [
        'id', 'name', 'expired_at', 'location', 'key', 'image', 'url', 
        'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return ads.map(ad => ad.get({ plain: true }));
  }

  /**
   * Get active ads (published and not expired)
   */
  async getActiveAds(): Promise<AdResponse[]> {
    const currentDate = new Date();
    
    const ads = await Ad.findAll({
      where: {
        status: 'published',
        [Op.or]: [
          { expired_at: null },
          { expired_at: { [Op.gt]: currentDate } }
        ]
      },
      attributes: [
        'id', 'name', 'expired_at', 'location', 'key', 'image', 'url', 
        'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return ads.map(ad => ad.get({ plain: true }));
  }

  /**
   * Create a new ad
   */
  async createAd(data: AdCreationAttributes): Promise<AdResponse> {
    // Check if key already exists
    const existingAd = await this.getAdByKey(data.key);
    if (existingAd) {
      throw new Error('Ad with this key already exists');
    }
    
    const ad = await Ad.create(data);
    
    const result = ad.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing ad
   */
  async updateAd(id: number, data: Partial<AdAttributes>): Promise<AdResponse | null> {
    const ad = await Ad.findByPk(id);
    
    if (!ad) return null;
    
    // If key is being changed, check for uniqueness
    if (data.key && data.key !== ad.key) {
      const existingAd = await this.getAdByKey(data.key);
      if (existingAd && existingAd.id !== id) {
        throw new Error('Ad with this key already exists');
      }
    }
    
    await ad.update(data);
    
    const result = ad.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete an ad
   */
  async deleteAd(id: number): Promise<boolean> {
    const ad = await Ad.findByPk(id);
    
    if (!ad) return false;
    
    await ad.destroy();
    
    return true;
  }

  /**
   * Search ads by name or key
   */
  async searchAds(query: string): Promise<AdResponse[]> {
    const ads = await Ad.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { key: { [Op.like]: `%${query}%` } },
          { location: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: [
        'id', 'name', 'expired_at', 'location', 'key', 'image', 'url', 
        'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return ads.map(ad => ad.get({ plain: true }));
  }

  /**
   * Increment click count for an ad
   */
  async incrementClick(id: number): Promise<AdResponse | null> {
    const ad = await Ad.findByPk(id);
    
    if (!ad) return null;
    
    await ad.increment('clicked', { by: 1 });
    await ad.reload(); // Reload to get updated data
    
    const result = ad.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }
}

export default new AdService();