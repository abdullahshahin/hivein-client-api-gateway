"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class ProductOptionService {
    /**
     * Get all product options with optional filtering
     */
    async getAllOptions(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const productOptions = await models_1.ProductOption.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            include: [
                {
                    model: models_1.Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku']
                },
                {
                    model: models_1.ProductOptionValue,
                    as: 'optionValues',
                    attributes: ['id', 'option_value', 'affect_price', 'order', 'affect_type']
                }
            ],
            order: [['product_id', 'ASC'], ['order', 'ASC']]
        });
        return productOptions.map(option => {
            const result = option.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get options by product ID
     */
    async getOptionsByProduct(productId) {
        const productOptions = await models_1.ProductOption.findAll({
            where: { product_id: productId },
            include: [
                {
                    model: models_1.ProductOptionValue,
                    as: 'optionValues',
                    attributes: ['id', 'option_value', 'affect_price', 'order', 'affect_type'],
                    order: [['order', 'ASC']]
                }
            ],
            order: [['order', 'ASC']]
        });
        return productOptions.map(option => {
            const result = option.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            if (result.optionValues) {
                result.optionValues = result.optionValues.map((value) => {
                    delete value.created_at;
                    delete value.updated_at;
                    return value;
                });
            }
            return result;
        });
    }
    /**
     * Get option by ID
     */
    async getOptionById(id) {
        const option = await models_1.ProductOption.findByPk(id, {
            include: [
                {
                    model: models_1.Product,
                    as: 'product',
                    attributes: ['id', 'name', 'sku']
                },
                {
                    model: models_1.ProductOptionValue,
                    as: 'optionValues',
                    attributes: ['id', 'option_value', 'affect_price', 'order', 'affect_type'],
                    order: [['order', 'ASC']]
                }
            ]
        });
        if (!option)
            return null;
        const result = option.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        if (result.optionValues) {
            result.optionValues = result.optionValues.map((value) => {
                delete value.created_at;
                delete value.updated_at;
                return value;
            });
        }
        return result;
    }
    /**
     * Create a new option
     */
    async createOption(data) {
        const option = await models_1.ProductOption.create(data);
        const result = option.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing option
     */
    async updateOption(id, data) {
        const option = await models_1.ProductOption.findByPk(id);
        if (!option)
            return null;
        await option.update(data);
        const result = option.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete an option
     */
    async deleteOption(id) {
        const option = await models_1.ProductOption.findByPk(id);
        if (!option)
            return false;
        // Delete all option values first
        await models_1.ProductOptionValue.destroy({
            where: { option_id: id }
        });
        await option.destroy();
        return true;
    }
    /**
     * Get option value by ID
     */
    async getOptionValueById(id) {
        const optionValue = await models_1.ProductOptionValue.findByPk(id, {
            include: [
                {
                    model: models_1.ProductOption,
                    as: 'option',
                    attributes: ['id', 'name', 'option_type', 'product_id']
                }
            ]
        });
        if (!optionValue)
            return null;
        const result = optionValue.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Create a new option value
     */
    async createOptionValue(data) {
        const optionValue = await models_1.ProductOptionValue.create(data);
        const result = optionValue.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing option value
     */
    async updateOptionValue(id, data) {
        const optionValue = await models_1.ProductOptionValue.findByPk(id);
        if (!optionValue)
            return null;
        await optionValue.update(data);
        const result = optionValue.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete an option value
     */
    async deleteOptionValue(id) {
        const optionValue = await models_1.ProductOptionValue.findByPk(id);
        if (!optionValue)
            return false;
        await optionValue.destroy();
        return true;
    }
    /**
     * Bulk create option values for an option
     */
    async createOptionValues(optionId, values) {
        const optionValues = values.map(value => ({
            option_id: optionId,
            option_value: value.option_value,
            affect_price: value.affect_price || 0,
            order: value.order || 9999,
            affect_type: value.affect_type || 0
        }));
        const createdValues = await models_1.ProductOptionValue.bulkCreate(optionValues);
        return createdValues.map(value => {
            const result = value.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Update option positions
     */
    async updateOptionPositions(positions) {
        try {
            for (const position of positions) {
                await models_1.ProductOption.update({ order: position.order }, { where: { id: position.id } });
            }
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Update option value positions
     */
    async updateOptionValuePositions(positions) {
        try {
            for (const position of positions) {
                await models_1.ProductOptionValue.update({ order: position.order }, { where: { id: position.id } });
            }
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Delete all options for a product
     */
    async deleteOptionsByProduct(productId) {
        // First get all option IDs for this product
        const options = await models_1.ProductOption.findAll({
            where: { product_id: productId },
            attributes: ['id']
        });
        const optionIds = options.map(o => o.id);
        if (optionIds.length > 0) {
            // Delete all option values for these options
            await models_1.ProductOptionValue.destroy({
                where: { option_id: optionIds }
            });
            // Then delete the options
            await models_1.ProductOption.destroy({
                where: { product_id: productId }
            });
        }
        return true;
    }
}
exports.default = new ProductOptionService();
