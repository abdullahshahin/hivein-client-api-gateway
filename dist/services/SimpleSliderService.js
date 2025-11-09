"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class SimpleSliderService {
    async getAllSliders(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const sliders = await models_1.SimpleSlider.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'key', 'description', 'status'],
            include: [
                {
                    model: models_1.SimpleSliderItem,
                    as: 'items',
                    attributes: ['id', 'title', 'image', 'link', 'description', 'order'],
                    required: false
                }
            ],
            order: [['id', 'ASC'], [{ model: models_1.SimpleSliderItem, as: 'items' }, 'order', 'ASC']]
        });
        return sliders.map(slider => slider.get({ plain: true }));
    }
    async getSliderById(id) {
        const slider = await models_1.SimpleSlider.findByPk(id, {
            attributes: ['id', 'name', 'key', 'description', 'status'],
            include: [
                {
                    model: models_1.SimpleSliderItem,
                    as: 'items',
                    attributes: ['id', 'title', 'image', 'link', 'description', 'order'],
                    required: false
                }
            ],
            order: [[{ model: models_1.SimpleSliderItem, as: 'items' }, 'order', 'ASC']]
        });
        if (!slider)
            return null;
        return slider.get({ plain: true });
    }
    async getSliderByKey(key) {
        const slider = await models_1.SimpleSlider.findOne({
            where: { key },
            attributes: ['id', 'name', 'key', 'description', 'status'],
            include: [
                {
                    model: models_1.SimpleSliderItem,
                    as: 'items',
                    attributes: ['id', 'title', 'image', 'link', 'description', 'order'],
                    required: false
                }
            ],
            order: [[{ model: models_1.SimpleSliderItem, as: 'items' }, 'order', 'ASC']]
        });
        if (!slider)
            return null;
        return slider.get({ plain: true });
    }
    async createSlider(data) {
        const slider = await models_1.SimpleSlider.create(data);
        const result = slider.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateSlider(id, data) {
        const slider = await models_1.SimpleSlider.findByPk(id);
        if (!slider)
            return null;
        await slider.update(data);
        const result = slider.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async deleteSlider(id) {
        const slider = await models_1.SimpleSlider.findByPk(id);
        if (!slider)
            return false;
        // Delete associated items first
        await models_1.SimpleSliderItem.destroy({
            where: { simple_slider_id: id }
        });
        await slider.destroy();
        return true;
    }
}
exports.default = new SimpleSliderService();
