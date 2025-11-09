"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class TagService {
    /**
     * Get all tags with optional filtering
     */
    async getAllTags(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const tags = await models_1.Tag.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
            order: [['name', 'ASC']]
        });
        return tags.map(tag => tag.get({ plain: true }));
    }
    /**
     * Get tag by ID
     */
    async getTagById(id) {
        const tag = await models_1.Tag.findByPk(id, {
            attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
            include: [{
                    model: models_1.Post,
                    as: 'posts',
                    attributes: ['id', 'name', 'description', 'status', 'is_featured', 'views'],
                    through: { attributes: [] }
                }]
        });
        if (!tag)
            return null;
        return tag.get({ plain: true });
    }
    /**
     * Create a new tag
     */
    async createTag(data) {
        const tag = await models_1.Tag.create(data);
        const result = tag.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing tag
     */
    async updateTag(id, data) {
        const tag = await models_1.Tag.findByPk(id);
        if (!tag)
            return null;
        await tag.update(data);
        const result = tag.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a tag
     */
    async deleteTag(id) {
        const tag = await models_1.Tag.findByPk(id);
        if (!tag)
            return false;
        // Delete related post-tag relationships
        await models_1.PostTag.destroy({ where: { tag_id: id } });
        await tag.destroy();
        return true;
    }
    /**
     * Search tags by name or description
     */
    async searchTags(query) {
        const tags = await models_1.Tag.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
            order: [['name', 'ASC']]
        });
        return tags.map(tag => tag.get({ plain: true }));
    }
    /**
     * Get tag with associated posts
     */
    async getTagWithPosts(id) {
        return this.getTagById(id);
    }
    /**
     * Get published tags
     */
    async getPublishedTags() {
        const tags = await models_1.Tag.findAll({
            where: { status: 'published' },
            attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
            order: [['name', 'ASC']]
        });
        return tags.map(tag => tag.get({ plain: true }));
    }
}
exports.default = new TagService();
