"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class TestimonialService {
    /**
     * Get all testimonials with optional filtering
     */
    async getAllTestimonials(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const testimonials = await models_1.Testimonial.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
            order: [['created_at', 'DESC']]
        });
        return testimonials.map(testimonial => testimonial.get({ plain: true }));
    }
    /**
     * Get testimonial by ID
     */
    async getTestimonialById(id) {
        const testimonial = await models_1.Testimonial.findByPk(id, {
            attributes: ['id', 'name', 'content', 'image', 'company', 'status']
        });
        if (!testimonial)
            return null;
        return testimonial.get({ plain: true });
    }
    /**
     * Create a new testimonial
     */
    async createTestimonial(data) {
        const testimonial = await models_1.Testimonial.create(data);
        const result = testimonial.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing testimonial
     */
    async updateTestimonial(id, data) {
        const testimonial = await models_1.Testimonial.findByPk(id);
        if (!testimonial)
            return null;
        await testimonial.update(data);
        const result = testimonial.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a testimonial
     */
    async deleteTestimonial(id) {
        const testimonial = await models_1.Testimonial.findByPk(id);
        if (!testimonial)
            return false;
        await testimonial.destroy();
        return true;
    }
    /**
     * Get published testimonials
     */
    async getPublishedTestimonials() {
        const testimonials = await models_1.Testimonial.findAll({
            where: { status: 'published' },
            attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
            order: [['created_at', 'DESC']]
        });
        return testimonials.map(testimonial => testimonial.get({ plain: true }));
    }
    /**
     * Search testimonials by name, content, or company
     */
    async searchTestimonials(query) {
        const testimonials = await models_1.Testimonial.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { content: { [sequelize_1.Op.like]: `%${query}%` } },
                    { company: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
            order: [['created_at', 'DESC']]
        });
        return testimonials.map(testimonial => testimonial.get({ plain: true }));
    }
    /**
     * Get testimonials by company
     */
    async getTestimonialsByCompany(company) {
        const testimonials = await models_1.Testimonial.findAll({
            where: {
                company: { [sequelize_1.Op.like]: `%${company}%` },
                status: 'published'
            },
            attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
            order: [['created_at', 'DESC']]
        });
        return testimonials.map(testimonial => testimonial.get({ plain: true }));
    }
    /**
     * Get random testimonials
     */
    async getRandomTestimonials(limit = 5) {
        const testimonials = await models_1.Testimonial.findAll({
            where: { status: 'published' },
            attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
            order: [['created_at', 'DESC']], // In production, use database-specific random ordering
            limit
        });
        return testimonials.map(testimonial => testimonial.get({ plain: true }));
    }
}
exports.default = new TestimonialService();
