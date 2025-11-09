import { SimpleSliderItem } from '../models';
import { SimpleSliderItemAttributes, SimpleSliderItemCreationAttributes } from '../models/SimpleSliderItem';
import { SimpleSliderItemResponse, QueryOptions } from '../types';

class SimpleSliderItemService {
  async getAllItems(options?: QueryOptions): Promise<SimpleSliderItemResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const items = await SimpleSliderItem.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'simple_slider_id', 'title', 'image', 'link', 'description', 'order'],
      order: [['order', 'ASC']]
    });

    return items.map(item => item.get({ plain: true }));
  }

  async getItemById(id: number): Promise<SimpleSliderItemResponse | null> {
    const item = await SimpleSliderItem.findByPk(id, {
      attributes: ['id', 'simple_slider_id', 'title', 'image', 'link', 'description', 'order']
    });

    if (!item) return null;
    
    return item.get({ plain: true });
  }

  async getItemsBySlider(sliderId: number): Promise<SimpleSliderItemResponse[]> {
    const items = await SimpleSliderItem.findAll({
      where: { simple_slider_id: sliderId },
      attributes: ['id', 'simple_slider_id', 'title', 'image', 'link', 'description', 'order'],
      order: [['order', 'ASC']]
    });

    return items.map(item => item.get({ plain: true }));
  }

  async createItem(data: SimpleSliderItemCreationAttributes): Promise<SimpleSliderItemResponse> {
    const item = await SimpleSliderItem.create(data);
    
    const result = item.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateItem(id: number, data: Partial<SimpleSliderItemAttributes>): Promise<SimpleSliderItemResponse | null> {
    const item = await SimpleSliderItem.findByPk(id);
    
    if (!item) return null;
    
    await item.update(data);
    
    const result = item.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async deleteItem(id: number): Promise<boolean> {
    const item = await SimpleSliderItem.findByPk(id);
    
    if (!item) return false;
    
    await item.destroy();
    
    return true;
  }
}

export default new SimpleSliderItemService();