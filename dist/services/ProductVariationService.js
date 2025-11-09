"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class ProductVariationService {
    /**
     * Get all product variations with optional filtering
     */
    async getAllVariations(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const variations = await models_1.ProductVariation.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            include: [
                {
                    model: models_1.Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                },
                {
                    model: models_1.Product,
                    as: 'configurableProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                },
                {
                    model: models_1.ProductVariationItem,
                    as: 'variationItems',
                    include: [
                        {
                            model: models_1.ProductAttribute,
                            as: 'attribute',
                            attributes: ['id', 'title', 'slug', 'color', 'image']
                        }
                    ]
                }
            ],
            order: [['id', 'ASC']]
        });
        return variations.map(variation => variation.get({ plain: true }));
    }
    /**
     * Get variations by configurable product ID
     */
    async getVariationsByProduct(configurableProductId, options) {
        const { page = 1, limit = 10 } = options || {};
        const variations = await models_1.ProductVariation.findAll({
            where: { configurable_product_id: configurableProductId },
            offset: (page - 1) * limit,
            limit,
            include: [
                {
                    model: models_1.Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'quantity', 'stock_status']
                },
                {
                    model: models_1.ProductVariationItem,
                    as: 'variationItems',
                    include: [
                        {
                            model: models_1.ProductAttribute,
                            as: 'attribute',
                            attributes: ['id', 'title', 'slug', 'color', 'image']
                        }
                    ]
                }
            ],
            order: [['is_default', 'DESC'], ['id', 'ASC']]
        });
        return variations.map(variation => variation.get({ plain: true }));
    }
    /**
     * Get variation by ID
     */
    async getVariationById(id) {
        const variation = await models_1.ProductVariation.findByPk(id, {
            include: [
                {
                    model: models_1.Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'quantity', 'stock_status']
                },
                {
                    model: models_1.Product,
                    as: 'configurableProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                },
                {
                    model: models_1.ProductVariationItem,
                    as: 'variationItems',
                    include: [
                        {
                            model: models_1.ProductAttribute,
                            as: 'attribute',
                            attributes: ['id', 'title', 'slug', 'color', 'image']
                        }
                    ]
                }
            ]
        });
        if (!variation)
            return null;
        return variation.get({ plain: true });
    }
    /**
     * Create a new variation
     */
    async createVariation(data) {
        const variation = await models_1.ProductVariation.create(data);
        return variation.get({ plain: true });
    }
    /**
     * Update an existing variation
     */
    async updateVariation(id, data) {
        const variation = await models_1.ProductVariation.findByPk(id);
        if (!variation)
            return null;
        await variation.update(data);
        return variation.get({ plain: true });
    }
    /**
     * Delete a variation
     */
    async deleteVariation(id) {
        const variation = await models_1.ProductVariation.findByPk(id);
        if (!variation)
            return false;
        // Delete all variation items first
        await models_1.ProductVariationItem.destroy({
            where: { variation_id: id }
        });
        await variation.destroy();
        return true;
    }
    /**
     * Create variation item
     */
    async createVariationItem(data) {
        const item = await models_1.ProductVariationItem.create(data);
        return item.get({ plain: true });
    }
    /**
     * Update variation items for a variation
     */
    async updateVariationItems(variationId, attributeIds) {
        // First, delete all existing variation items
        await models_1.ProductVariationItem.destroy({
            where: { variation_id: variationId }
        });
        // Then create new variation items
        if (attributeIds.length > 0) {
            const variationItems = attributeIds.map(attributeId => ({
                variation_id: variationId,
                attribute_id: attributeId
            }));
            await models_1.ProductVariationItem.bulkCreate(variationItems);
        }
        return true;
    }
    /**
     * Set default variation for a configurable product
     */
    async setDefaultVariation(configurableProductId, variationId) {
        // First, unset all default variations for this configurable product
        await models_1.ProductVariation.update({ is_default: 0 }, { where: { configurable_product_id: configurableProductId } });
        // Then set the specified variation as default
        const result = await models_1.ProductVariation.update({ is_default: 1 }, { where: { id: variationId, configurable_product_id: configurableProductId } });
        return result[0] > 0;
    }
    /**
     * Get default variation for a configurable product
     */
    async getDefaultVariation(configurableProductId) {
        const variation = await models_1.ProductVariation.findOne({
            where: {
                configurable_product_id: configurableProductId,
                is_default: 1
            },
            include: [
                {
                    model: models_1.Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'quantity', 'stock_status']
                },
                {
                    model: models_1.ProductVariationItem,
                    as: 'variationItems',
                    include: [
                        {
                            model: models_1.ProductAttribute,
                            as: 'attribute',
                            attributes: ['id', 'title', 'slug', 'color', 'image']
                        }
                    ]
                }
            ]
        });
        if (!variation)
            return null;
        return variation.get({ plain: true });
    }
    /**
     * Delete all variations for a configurable product
     */
    async deleteVariationsByProduct(configurableProductId) {
        // First get all variation IDs for this product
        const variations = await models_1.ProductVariation.findAll({
            where: { configurable_product_id: configurableProductId },
            attributes: ['id']
        });
        const variationIds = variations.map(v => v.id);
        if (variationIds.length > 0) {
            // Delete all variation items for these variations
            await models_1.ProductVariationItem.destroy({
                where: { variation_id: variationIds }
            });
            // Then delete the variations
            await models_1.ProductVariation.destroy({
                where: { configurable_product_id: configurableProductId }
            });
        }
        return true;
    }
}
exports.default = new ProductVariationService();
