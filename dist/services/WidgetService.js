"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class WidgetService {
    async getAllWidgets(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const widgets = await models_1.Widget.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'widget_id', 'sidebar_id', 'theme', 'position', 'data'],
            order: [['position', 'ASC']]
        });
        return widgets.map(widget => widget.get({ plain: true }));
    }
    async getWidgetById(id) {
        const widget = await models_1.Widget.findByPk(id, {
            attributes: ['id', 'widget_id', 'sidebar_id', 'theme', 'position', 'data']
        });
        if (!widget)
            return null;
        return widget.get({ plain: true });
    }
    async createWidget(data) {
        const widget = await models_1.Widget.create(data);
        const result = widget.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateWidget(id, data) {
        const widget = await models_1.Widget.findByPk(id);
        if (!widget)
            return null;
        await widget.update(data);
        const result = widget.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async deleteWidget(id) {
        const widget = await models_1.Widget.findByPk(id);
        if (!widget)
            return false;
        await widget.destroy();
        return true;
    }
}
exports.default = new WidgetService();
