import { SimpleSlider, SimpleSliderItem } from '../models';
import { SimpleSliderAttributes, SimpleSliderCreationAttributes } from '../models/SimpleSlider';
import { SimpleSliderResponse, QueryOptions } from '../types';

class SimpleSliderService {
  async getAllSliders(options?: QueryOptions): Promise<SimpleSliderResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const sliders = await SimpleSlider.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'key', 'description', 'status'],
      include: [
        {
          model: SimpleSliderItem,
          as: 'items',
          attributes: ['id', 'title', 'image', 'link', 'description', 'order'],
          required: false
        }
      ],
      order: [['id', 'ASC'], [{ model: SimpleSliderItem, as: 'items' }, 'order', 'ASC']]
    });

    return sliders.map(slider => slider.get({ plain: true }));
  }

  async getSliderById(id: number): Promise<SimpleSliderResponse | null> {
    const slider = await SimpleSlider.findByPk(id, {
      attributes: ['id', 'name', 'key', 'description', 'status'],
      include: [
        {
          model: SimpleSliderItem,
          as: 'items',
          attributes: ['id', 'title', 'image', 'link', 'description', 'order'],
          required: false
        }
      ],
      order: [[{ model: SimpleSliderItem, as: 'items' }, 'order', 'ASC']]
    });

    if (!slider) return null;
    
    return slider.get({ plain: true });
  }

  async getSliderByKey(key: string): Promise<SimpleSliderResponse | null> {
    const slider = await SimpleSlider.findOne({
      where: { key },
      attributes: ['id', 'name', 'key', 'description', 'status'],
      include: [
        {
          model: SimpleSliderItem,
          as: 'items',
          attributes: ['id', 'title', 'image', 'link', 'description', 'order'],
          required: false
        }
      ],
      order: [[{ model: SimpleSliderItem, as: 'items' }, 'order', 'ASC']]
    });

    if (!slider) return null;
    
    return slider.get({ plain: true });
  }

  async createSlider(data: SimpleSliderCreationAttributes): Promise<SimpleSliderResponse> {
    const slider = await SimpleSlider.create(data);
    
    const result = slider.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateSlider(id: number, data: Partial<SimpleSliderAttributes>): Promise<SimpleSliderResponse | null> {
    const slider = await SimpleSlider.findByPk(id);
    
    if (!slider) return null;
    
    await slider.update(data);
    
    const result = slider.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async deleteSlider(id: number): Promise<boolean> {
    const slider = await SimpleSlider.findByPk(id);
    
    if (!slider) return false;
    
    // Delete associated items first
    await SimpleSliderItem.destroy({
      where: { simple_slider_id: id }
    });
    
    await slider.destroy();
    
    return true;
  }
}

export default new SimpleSliderService();