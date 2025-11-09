"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class CurrencyService {
    /**
     * Get all currencies with optional filtering
     */
    async getAllCurrencies(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const currencies = await models_1.Currency.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: [
                'id', 'title', 'symbol', 'is_prefix_symbol', 'decimals', 'order', 'is_default', 'exchange_rate'
            ],
            order: [['order', 'ASC'], ['title', 'ASC']]
        });
        return currencies.map(currency => currency.get({ plain: true }));
    }
    /**
     * Get currency by ID
     */
    async getCurrencyById(id) {
        const currency = await models_1.Currency.findByPk(id, {
            attributes: [
                'id', 'title', 'symbol', 'is_prefix_symbol', 'decimals', 'order', 'is_default', 'exchange_rate'
            ]
        });
        if (!currency)
            return null;
        return currency.get({ plain: true });
    }
    /**
     * Get default currency
     */
    async getDefaultCurrency() {
        const currency = await models_1.Currency.findOne({
            where: { is_default: true },
            attributes: [
                'id', 'title', 'symbol', 'is_prefix_symbol', 'decimals', 'order', 'is_default', 'exchange_rate'
            ]
        });
        if (!currency)
            return null;
        return currency.get({ plain: true });
    }
    /**
     * Create a new currency
     */
    async createCurrency(data) {
        // Check if currency title or symbol already exists
        const existingCurrency = await models_1.Currency.findOne({
            where: {
                [sequelize_1.Op.or]: [
                    { title: data.title },
                    { symbol: data.symbol }
                ]
            }
        });
        if (existingCurrency) {
            throw new Error('Currency with this title or symbol already exists');
        }
        // If this is the first currency or is_default is true, make it default
        const currencyCount = await models_1.Currency.count();
        if (currencyCount === 0 || data.is_default) {
            // If setting as default, remove default from other currencies
            if (data.is_default) {
                await models_1.Currency.update({ is_default: false }, { where: { is_default: true } });
            }
            data.is_default = true;
        }
        const currency = await models_1.Currency.create(data);
        const result = currency.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing currency
     */
    async updateCurrency(id, data) {
        const currency = await models_1.Currency.findByPk(id);
        if (!currency)
            return null;
        // If title or symbol is being changed, check for uniqueness
        if (data.title || data.symbol) {
            const existingCurrency = await models_1.Currency.findOne({
                where: {
                    [sequelize_1.Op.and]: [
                        { id: { [sequelize_1.Op.ne]: id } },
                        {
                            [sequelize_1.Op.or]: [
                                ...(data.title ? [{ title: data.title }] : []),
                                ...(data.symbol ? [{ symbol: data.symbol }] : [])
                            ]
                        }
                    ]
                }
            });
            if (existingCurrency) {
                throw new Error('Currency with this title or symbol already exists');
            }
        }
        // If setting as default, remove default from other currencies
        if (data.is_default === true) {
            await models_1.Currency.update({ is_default: false }, { where: { is_default: true } });
        }
        await currency.update(data);
        const result = currency.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a currency
     */
    async deleteCurrency(id) {
        const currency = await models_1.Currency.findByPk(id);
        if (!currency)
            return false;
        // Don't allow deleting the default currency if it's the only one
        const currencyCount = await models_1.Currency.count();
        if (currency.is_default && currencyCount === 1) {
            throw new Error('Cannot delete the only currency');
        }
        // If deleting the default currency, set another one as default
        if (currency.is_default) {
            const nextCurrency = await models_1.Currency.findOne({
                where: {
                    id: { [sequelize_1.Op.ne]: id }
                },
                order: [['order', 'ASC'], ['id', 'ASC']]
            });
            if (nextCurrency) {
                await nextCurrency.update({ is_default: true });
            }
        }
        await currency.destroy();
        return true;
    }
    /**
     * Set currency as default
     */
    async setDefaultCurrency(id) {
        const currency = await models_1.Currency.findByPk(id);
        if (!currency)
            return null;
        // Remove default from all currencies first
        await models_1.Currency.update({ is_default: false }, { where: { is_default: true } });
        // Set this currency as default
        await currency.update({ is_default: true });
        const result = currency.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update exchange rates for multiple currencies
     */
    async updateExchangeRates(rates) {
        const updatedCurrencies = [];
        for (const [currencyId, rate] of Object.entries(rates)) {
            const id = parseInt(currencyId);
            if (isNaN(id) || rate <= 0)
                continue;
            const currency = await models_1.Currency.findByPk(id);
            if (currency) {
                await currency.update({ exchange_rate: rate });
                const result = currency.get({ plain: true });
                delete result.created_at;
                delete result.updated_at;
                updatedCurrencies.push(result);
            }
        }
        return updatedCurrencies;
    }
    /**
     * Format currency amount
     */
    formatCurrencyAmount(amount, currency) {
        const decimals = currency.decimals || 0;
        const formattedAmount = amount.toFixed(decimals);
        if (currency.is_prefix_symbol) {
            return `${currency.symbol}${formattedAmount}`;
        }
        else {
            return `${formattedAmount}${currency.symbol}`;
        }
    }
    /**
     * Convert amount between currencies
     */
    convertCurrency(amount, fromCurrency, toCurrency) {
        // Convert to base currency first (using exchange rate)
        const baseAmount = amount / fromCurrency.exchange_rate;
        // Convert from base currency to target currency
        const convertedAmount = baseAmount * toCurrency.exchange_rate;
        return convertedAmount;
    }
}
exports.default = new CurrencyService();
