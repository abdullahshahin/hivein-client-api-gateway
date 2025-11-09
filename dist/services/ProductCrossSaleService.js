"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class ProductCrossSaleService {
    /**
     * Get all cross-sale relations with optional filtering
     */
    async getAllCrossSales(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const relations = await models_1.ProductCrossSaleRelation.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            include: [
                {
                    model: models_1.Product,
                    as: 'fromProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                },
                {
                    model: models_1.Product,
                    as: 'toProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                }
            ],
            order: [['from_product_id', 'ASC']]
        });
        return relations.map(relation => relation.get({ plain: true }));
    }
    /**
     * Get cross-sale relations for a specific product
     */
    async getCrossSalesByProduct(productId, options) {
        const { page = 1, limit = 10 } = options || {};
        const relations = await models_1.ProductCrossSaleRelation.findAll({
            where: { from_product_id: productId },
            offset: (page - 1) * limit,
            limit,
            include: [
                {
                    model: models_1.Product,
                    as: 'toProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'sale_price', 'image', 'status']
                }
            ],
            order: [['to_product_id', 'ASC']]
        });
        return relations.map(relation => relation.get({ plain: true }));
    }
    /**
     * Create a new cross-sale relation
     */
    async createCrossSale(data) {
        const relation = await models_1.ProductCrossSaleRelation.create(data);
        return relation.get({ plain: true });
    }
    /**
     * Update an existing cross-sale relation
     */
    async updateCrossSale(fromProductId, toProductId, data) {
        const relation = await models_1.ProductCrossSaleRelation.findOne({
            where: {
                from_product_id: fromProductId,
                to_product_id: toProductId
            }
        });
        if (!relation)
            return null;
        await relation.update(data);
        return relation.get({ plain: true });
    }
    /**
     * Delete a cross-sale relation
     */
    async deleteCrossSale(fromProductId, toProductId) {
        const relation = await models_1.ProductCrossSaleRelation.findOne({
            where: {
                from_product_id: fromProductId,
                to_product_id: toProductId
            }
        });
        if (!relation)
            return false;
        await relation.destroy();
        return true;
    }
    /**
     * Delete all cross-sale relations for a product
     */
    async deleteCrossSalesByProduct(productId) {
        const result = await models_1.ProductCrossSaleRelation.destroy({
            where: { from_product_id: productId }
        });
        return result > 0;
    }
    /**
     * Bulk update cross-sale relations for a product
     */
    async updateProductCrossSales(fromProductId, relations) {
        // First, delete all existing relations for this product
        await models_1.ProductCrossSaleRelation.destroy({
            where: { from_product_id: fromProductId }
        });
        // Then create new relations
        if (relations.length > 0) {
            const crossSaleData = relations.map(relation => ({
                from_product_id: fromProductId,
                to_product_id: relation.to_product_id,
                is_variant: relation.is_variant || 0,
                price: relation.price || 0.00,
                price_type: relation.price_type || 'fixed',
                apply_to_all_variations: relation.apply_to_all_variations || 1
            }));
            await models_1.ProductCrossSaleRelation.bulkCreate(crossSaleData);
        }
        return true;
    }
    /**
     * Get cross-sale relation by product IDs
     */
    async getCrossSaleByProducts(fromProductId, toProductId) {
        const relation = await models_1.ProductCrossSaleRelation.findOne({
            where: {
                from_product_id: fromProductId,
                to_product_id: toProductId
            },
            include: [
                {
                    model: models_1.Product,
                    as: 'fromProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                },
                {
                    model: models_1.Product,
                    as: 'toProduct',
                    attributes: ['id', 'name', 'sku', 'price', 'image']
                }
            ]
        });
        if (!relation)
            return null;
        return relation.get({ plain: true });
    }
}
exports.default = new ProductCrossSaleService();
