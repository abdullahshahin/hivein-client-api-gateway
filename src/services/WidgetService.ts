import { Widget } from '../models';
import { WidgetAttributes, WidgetCreationAttributes } from '../models/Widget';
import { WidgetResponse, QueryOptions } from '../types';

class WidgetService {
  async getAllWidgets(options?: QueryOptions): Promise<WidgetResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const widgets = await Widget.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'widget_id', 'sidebar_id', 'theme', 'position', 'data'],
      order: [['position', 'ASC']]
    });

    return widgets.map(widget => widget.get({ plain: true }));
  }

  async getWidgetById(id: number): Promise<WidgetResponse | null> {
    const widget = await Widget.findByPk(id, {
      attributes: ['id', 'widget_id', 'sidebar_id', 'theme', 'position', 'data']
    });

    if (!widget) return null;
    
    return widget.get({ plain: true });
  }

  async createWidget(data: WidgetCreationAttributes): Promise<WidgetResponse> {
    const widget = await Widget.create(data);
    
    const result = widget.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateWidget(id: number, data: Partial<WidgetAttributes>): Promise<WidgetResponse | null> {
    const widget = await Widget.findByPk(id);
    
    if (!widget) return null;
    
    await widget.update(data);
    
    const result = widget.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async deleteWidget(id: number): Promise<boolean> {
    const widget = await Widget.findByPk(id);
    
    if (!widget) return false;
    
    await widget.destroy();
    
    return true;
  }
}

export default new WidgetService();