"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class ProductLabelService {
    /**
     * Get all product labels with optional filtering
     */
    async getAllLabels(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const labels = await models_1.ProductLabel.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'color', 'status'],
            order: [['id', 'ASC']]
        });
        return labels.map(label => label.get({ plain: true }));
    }
    /**
     * Get label by ID
     */
    async getLabelById(id) {
        const label = await models_1.ProductLabel.findByPk(id, {
            attributes: ['id', 'name', 'color', 'status']
        });
        if (!label)
            return null;
        return label.get({ plain: true });
    }
    /**
     * Get label with products
     */
    async getLabelWithProducts(id, options) {
        const { page = 1, limit = 10 } = options || {};
        const label = await models_1.ProductLabel.findByPk(id, {
            attributes: ['id', 'name', 'color', 'status'],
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
        if (!label)
            return null;
        return label.get({ plain: true });
    }
    /**
     * Create a new label
     */
    async createLabel(data) {
        const label = await models_1.ProductLabel.create(data);
        const result = label.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing label
     */
    async updateLabel(id, data) {
        const label = await models_1.ProductLabel.findByPk(id);
        if (!label)
            return null;
        await label.update(data);
        const result = label.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a label
     */
    async deleteLabel(id) {
        const label = await models_1.ProductLabel.findByPk(id);
        if (!label)
            return false;
        await label.destroy();
        return true;
    }
    /**
     * Search labels by name
     */
    async searchLabels(query) {
        const labels = await models_1.ProductLabel.findAll({
            where: {
                name: { [sequelize_1.Op.like]: `%${query}%` }
            },
            attributes: ['id', 'name', 'color', 'status'],
            order: [['id', 'ASC']]
        });
        return labels.map(label => label.get({ plain: true }));
    }
    /**
     * Update label products
     */
    async updateLabelProducts(labelId, productIds) {
        const label = await models_1.ProductLabel.findByPk(labelId);
        if (!label)
            return false;
        // Remove all existing product associations
        await label.setProducts([]);
        // Add new product associations
        if (productIds.length > 0) {
            await label.setProducts(productIds);
        }
        return true;
    }
    /**
     * Add product to label
     */
    async addProductToLabel(labelId, productId) {
        const label = await models_1.ProductLabel.findByPk(labelId);
        if (!label)
            return false;
        await label.addProduct(productId);
        return true;
    }
    /**
     * Remove product from label
     */
    async removeProductFromLabel(labelId, productId) {
        const label = await models_1.ProductLabel.findByPk(labelId);
        if (!label)
            return false;
        await label.removeProduct(productId);
        return true;
    }
}
exports.default = new ProductLabelService();
