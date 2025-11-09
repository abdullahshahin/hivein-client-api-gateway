"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class FaqService {
    async getAllFaqs(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const faqs = await models_1.Faq.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'question', 'answer', 'category_id', 'status'],
            include: [
                {
                    model: models_1.FaqCategory,
                    as: 'category',
                    attributes: ['id', 'name'],
                    required: false
                }
            ],
            order: [['id', 'DESC']]
        });
        return faqs.map(faq => faq.get({ plain: true }));
    }
    async getFaqById(id) {
        const faq = await models_1.Faq.findByPk(id, {
            attributes: ['id', 'question', 'answer', 'category_id', 'status'],
            include: [
                {
                    model: models_1.FaqCategory,
                    as: 'category',
                    attributes: ['id', 'name'],
                    required: false
                }
            ]
        });
        if (!faq)
            return null;
        return faq.get({ plain: true });
    }
    async getFaqsByCategory(categoryId) {
        const faqs = await models_1.Faq.findAll({
            where: {
                category_id: categoryId,
                status: 'published'
            },
            attributes: ['id', 'question', 'answer', 'category_id', 'status'],
            order: [['id', 'ASC']]
        });
        return faqs.map(faq => faq.get({ plain: true }));
    }
    async createFaq(data) {
        const faq = await models_1.Faq.create(data);
        const result = faq.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateFaq(id, data) {
        const faq = await models_1.Faq.findByPk(id);
        if (!faq)
            return null;
        await faq.update(data);
        const result = faq.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async deleteFaq(id) {
        const faq = await models_1.Faq.findByPk(id);
        if (!faq)
            return false;
        await faq.destroy();
        return true;
    }
    async searchFaqs(query) {
        const faqs = await models_1.Faq.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { question: { [sequelize_1.Op.like]: `%${query}%` } },
                    { answer: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'question', 'answer', 'category_id', 'status'],
            include: [
                {
                    model: models_1.FaqCategory,
                    as: 'category',
                    attributes: ['id', 'name'],
                    required: false
                }
            ]
        });
        return faqs.map(faq => faq.get({ plain: true }));
    }
}
exports.default = new FaqService();
