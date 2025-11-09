"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class ProductTagService {
    /**
     * Get all product tags with optional filtering
     */
    async getAllTags(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const tags = await models_1.ProductTag.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'description', 'status'],
            order: [['id', 'ASC']]
        });
        return tags.map(tag => tag.get({ plain: true }));
    }
    /**
     * Get tag by ID
     */
    async getTagById(id) {
        const tag = await models_1.ProductTag.findByPk(id, {
            attributes: ['id', 'name', 'description', 'status']
        });
        if (!tag)
            return null;
        return tag.get({ plain: true });
    }
    /**
     * Get tag with products
     */
    async getTagWithProducts(id, options) {
        const { page = 1, limit = 10 } = options || {};
        const tag = await models_1.ProductTag.findByPk(id, {
            attributes: ['id', 'name', 'description', 'status'],
            include: [
                {
                    model: models_1.Product,
                    as: 'products',
                    attributes: ['id', 'name', 'description', 'status', 'sku', 'price', 'sale_price', 'image', 'is_featured'],
                    through: { attributes: [] },
                    limit
                }
            ]
        });
        if (!tag)
            return null;
        return tag.get({ plain: true });
    }
    /**
     * Create a new tag
     */
    async createTag(data) {
        const tag = await models_1.ProductTag.create(data);
        const result = tag.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing tag
     */
    async updateTag(id, data) {
        const tag = await models_1.ProductTag.findByPk(id);
        if (!tag)
            return null;
        await tag.update(data);
        const result = tag.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a tag
     */
    async deleteTag(id) {
        const tag = await models_1.ProductTag.findByPk(id);
        if (!tag)
            return false;
        await tag.destroy();
        return true;
    }
    /**
     * Search tags by name or description
     */
    async searchTags(query) {
        const tags = await models_1.ProductTag.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'name', 'description', 'status'],
            order: [['id', 'ASC']]
        });
        return tags.map(tag => tag.get({ plain: true }));
    }
    /**
     * Update tag products
     */
    async updateTagProducts(tagId, productIds) {
        const tag = await models_1.ProductTag.findByPk(tagId);
        if (!tag)
            return false;
        // Remove all existing product associations
        await tag.setProducts([]);
        // Add new product associations
        if (productIds.length > 0) {
            await tag.setProducts(productIds);
        }
        return true;
    }
    /**
     * Add product to tag
     */
    async addProductToTag(tagId, productId) {
        const tag = await models_1.ProductTag.findByPk(tagId);
        if (!tag)
            return false;
        await tag.addProduct(productId);
        return true;
    }
    /**
     * Remove product from tag
     */
    async removeProductFromTag(tagId, productId) {
        const tag = await models_1.ProductTag.findByPk(tagId);
        if (!tag)
            return false;
        await tag.removeProduct(productId);
        return true;
    }
}
exports.default = new ProductTagService();
