"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateExchangeRatesSchema = exports.updateCurrencySchema = exports.createCurrencySchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a currency
exports.createCurrencySchema = joi_1.default.object({
    title: joi_1.default.string().max(191).required(),
    symbol: joi_1.default.string().max(10).required(),
    is_prefix_symbol: joi_1.default.number().integer().valid(0, 1).default(0),
    decimals: joi_1.default.number().integer().min(0).max(8).default(0),
    order: joi_1.default.number().integer().min(0).default(0),
    is_default: joi_1.default.boolean().default(false),
    exchange_rate: joi_1.default.number().positive().default(1)
});
// Schema for updating a currency
exports.updateCurrencySchema = joi_1.default.object({
    title: joi_1.default.string().max(191),
    symbol: joi_1.default.string().max(10),
    is_prefix_symbol: joi_1.default.number().integer().valid(0, 1),
    decimals: joi_1.default.number().integer().min(0).max(8),
    order: joi_1.default.number().integer().min(0),
    is_default: joi_1.default.boolean(),
    exchange_rate: joi_1.default.number().positive()
}).min(1); // At least one field must be provided
// Schema for updating exchange rates
exports.updateExchangeRatesSchema = joi_1.default.object({
    rates: joi_1.default.object().pattern(joi_1.default.string(), // currency ID as string
    joi_1.default.number().positive() // exchange rate
    ).required()
});
