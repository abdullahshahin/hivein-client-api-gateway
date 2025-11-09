"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class FaqCategoryService {
    async getAllCategories(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const categories = await models_1.FaqCategory.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'order', 'status', 'description'],
            order: [['order', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    async getCategoryById(id) {
        const category = await models_1.FaqCategory.findByPk(id, {
            attributes: ['id', 'name', 'order', 'status', 'description']
        });
        if (!category)
            return null;
        return category.get({ plain: true });
    }
    async getCategoryWithFaqs(id) {
        const category = await models_1.FaqCategory.findByPk(id, {
            attributes: ['id', 'name', 'order', 'status', 'description'],
            include: [
                {
                    model: models_1.Faq,
                    as: 'faqs',
                    attributes: ['id', 'question', 'answer', 'status'],
                    where: { status: 'published' },
                    required: false
                }
            ]
        });
        if (!category)
            return null;
        return category.get({ plain: true });
    }
    async createCategory(data) {
        const category = await models_1.FaqCategory.create(data);
        const result = category.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateCategory(id, data) {
        const category = await models_1.FaqCategory.findByPk(id);
        if (!category)
            return null;
        await category.update(data);
        const result = category.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async deleteCategory(id) {
        const category = await models_1.FaqCategory.findByPk(id);
        if (!category)
            return false;
        // Delete associated FAQs first
        await models_1.Faq.destroy({
            where: { category_id: id }
        });
        await category.destroy();
        return true;
    }
}
exports.default = new FaqCategoryService();
