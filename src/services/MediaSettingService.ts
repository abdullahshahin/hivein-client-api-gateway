import { MediaSetting, MediaFile } from '../models';
import { MediaSettingAttributes, MediaSettingCreationAttributes } from '../models/MediaSetting';
import { Op } from 'sequelize';

interface QueryOptions {
  page?: number;
  limit?: number;
  filter?: any;
}

interface MediaSettingResponse {
  id: number;
  key: string;
  value: string | null;
  media_id: number | null;
  user_id: number | null;
  media?: any;
}

class MediaSettingService {
  async getAllSettings(options?: QueryOptions): Promise<MediaSettingResponse[]> {
    const { page = 1, limit = 20, filter = {} } = options || {};
    
    const settings = await MediaSetting.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
      include: [
        {
          model: MediaFile,
          as: 'media',
          attributes: ['id', 'name', 'url'],
          required: false
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return settings.map(setting => setting.get({ plain: true }));
  }

  async getSettingById(id: number): Promise<MediaSettingResponse | null> {
    const setting = await MediaSetting.findByPk(id, {
      attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
      include: [
        {
          model: MediaFile,
          as: 'media',
          attributes: ['id', 'name', 'url'],
          required: false
        }
      ]
    });

    if (!setting) return null;
    
    return setting.get({ plain: true });
  }

  async getSettingByKey(key: string): Promise<MediaSettingResponse | null> {
    const setting = await MediaSetting.findOne({
      where: { key },
      attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
      include: [
        {
          model: MediaFile,
          as: 'media',
          attributes: ['id', 'name', 'url'],
          required: false
        }
      ]
    });

    if (!setting) return null;
    
    return setting.get({ plain: true });
  }

  async getSettingsByMedia(mediaId: number): Promise<MediaSettingResponse[]> {
    const settings = await MediaSetting.findAll({
      where: { media_id: mediaId },
      attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
      order: [['key', 'ASC']]
    });

    return settings.map(setting => setting.get({ plain: true }));
  }

  async getSettingsByUser(userId: number): Promise<MediaSettingResponse[]> {
    const settings = await MediaSetting.findAll({
      where: { user_id: userId },
      attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
      include: [
        {
          model: MediaFile,
          as: 'media',
          attributes: ['id', 'name', 'url'],
          required: false
        }
      ],
      order: [['key', 'ASC']]
    });

    return settings.map(setting => setting.get({ plain: true }));
  }

  async createSetting(data: MediaSettingCreationAttributes): Promise<MediaSettingResponse> {
    const setting = await MediaSetting.create(data);
    
    const result = setting.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateSetting(id: number, data: Partial<MediaSettingAttributes>): Promise<MediaSettingResponse | null> {
    const setting = await MediaSetting.findByPk(id);
    
    if (!setting) return null;
    
    await setting.update(data);
    
    const result = setting.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateSettingByKey(key: string, value: string, mediaId?: number, userId?: number): Promise<MediaSettingResponse | null> {
    const whereClause: any = { key };
    if (mediaId !== undefined) whereClause.media_id = mediaId;
    if (userId !== undefined) whereClause.user_id = userId;

    const [setting, created] = await MediaSetting.findOrCreate({
      where: whereClause,
      defaults: {
        key,
        value,
        media_id: mediaId || null,
        user_id: userId || null
      }
    });

    if (!created) {
      await setting.update({ value });
    }
    
    const result = setting.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async deleteSetting(id: number): Promise<boolean> {
    const setting = await MediaSetting.findByPk(id);
    
    if (!setting) return false;
    
    await setting.destroy();
    
    return true;
  }

  async deleteSettingByKey(key: string, mediaId?: number, userId?: number): Promise<boolean> {
    const whereClause: any = { key };
    if (mediaId !== undefined) whereClause.media_id = mediaId;
    if (userId !== undefined) whereClause.user_id = userId;

    const deletedCount = await MediaSetting.destroy({
      where: whereClause
    });
    
    return deletedCount > 0;
  }

  async searchSettings(query: string): Promise<MediaSettingResponse[]> {
    const settings = await MediaSetting.findAll({
      where: {
        [Op.or]: [
          { key: { [Op.like]: `%${query}%` } },
          { value: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
      include: [
        {
          model: MediaFile,
          as: 'media',
          attributes: ['id', 'name', 'url'],
          required: false
        }
      ],
      order: [['key', 'ASC']]
    });

    return settings.map(setting => setting.get({ plain: true }));
  }
}

export default new MediaSettingService();