"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class SimpleSliderItemService {
    async getAllItems(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const items = await models_1.SimpleSliderItem.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'simple_slider_id', 'title', 'image', 'link', 'description', 'order'],
            order: [['order', 'ASC']]
        });
        return items.map(item => item.get({ plain: true }));
    }
    async getItemById(id) {
        const item = await models_1.SimpleSliderItem.findByPk(id, {
            attributes: ['id', 'simple_slider_id', 'title', 'image', 'link', 'description', 'order']
        });
        if (!item)
            return null;
        return item.get({ plain: true });
    }
    async getItemsBySlider(sliderId) {
        const items = await models_1.SimpleSliderItem.findAll({
            where: { simple_slider_id: sliderId },
            attributes: ['id', 'simple_slider_id', 'title', 'image', 'link', 'description', 'order'],
            order: [['order', 'ASC']]
        });
        return items.map(item => item.get({ plain: true }));
    }
    async createItem(data) {
        const item = await models_1.SimpleSliderItem.create(data);
        const result = item.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateItem(id, data) {
        const item = await models_1.SimpleSliderItem.findByPk(id);
        if (!item)
            return null;
        await item.update(data);
        const result = item.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async deleteItem(id) {
        const item = await models_1.SimpleSliderItem.findByPk(id);
        if (!item)
            return false;
        await item.destroy();
        return true;
    }
}
exports.default = new SimpleSliderItemService();
