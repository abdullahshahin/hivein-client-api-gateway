import { Setting } from '../models';
import { SettingAttributes, SettingCreationAttributes } from '../models/Setting';
import { SettingResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class SettingService {
  /**
   * Get all settings with optional filtering
   */
  async getAllSettings(options?: QueryOptions): Promise<SettingResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const settings = await Setting.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'key', 'value'],
      order: [['key', 'ASC']]
    });

    return settings.map(setting => setting.get({ plain: true }));
  }

  /**
   * Get setting by ID
   */
  async getSettingById(id: number): Promise<SettingResponse | null> {
    const setting = await Setting.findByPk(id, {
      attributes: ['id', 'key', 'value']
    });

    if (!setting) return null;
    
    return setting.get({ plain: true });
  }

  /**
   * Get setting by key
   */
  async getSettingByKey(key: string): Promise<SettingResponse | null> {
    const setting = await Setting.findOne({
      where: { key },
      attributes: ['id', 'key', 'value']
    });

    if (!setting) return null;
    
    return setting.get({ plain: true });
  }

  /**
   * Create a new setting
   */
  async createSetting(data: SettingCreationAttributes): Promise<SettingResponse> {
    const setting = await Setting.create(data);
    
    const result = setting.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing setting
   */
  async updateSetting(id: number, data: Partial<SettingAttributes>): Promise<SettingResponse | null> {
    const setting = await Setting.findByPk(id);
    
    if (!setting) return null;
    
    await setting.update(data);
    
    const result = setting.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a setting
   */
  async deleteSetting(id: number): Promise<boolean> {
    const setting = await Setting.findByPk(id);
    
    if (!setting) return false;
    
    await setting.destroy();
    
    return true;
  }

  /**
   * Search settings by key or value
   */
  async searchSettings(query: string): Promise<SettingResponse[]> {
    const settings = await Setting.findAll({
      where: {
        [Op.or]: [
          { key: { [Op.like]: `%${query}%` } },
          { value: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'key', 'value']
    });

    return settings.map(setting => setting.get({ plain: true }));
  }
}

export default new SettingService();