"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOptionValueSchema = exports.createOptionValueSchema = exports.updateOptionSchema = exports.createOptionSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product option
exports.createOptionSchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    option_type: joi_1.default.string().max(191).allow('').allow(null),
    product_id: joi_1.default.number().integer().positive().required(),
    order: joi_1.default.number().integer().min(0).default(9999),
    required: joi_1.default.number().integer().min(0).max(1).default(0)
});
// Schema for updating a product option
exports.updateOptionSchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    option_type: joi_1.default.string().max(191).allow('').allow(null),
    product_id: joi_1.default.number().integer().positive(),
    order: joi_1.default.number().integer().min(0),
    required: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
// Schema for creating a product option value
exports.createOptionValueSchema = joi_1.default.object({
    option_id: joi_1.default.number().integer().positive().required(),
    option_value: joi_1.default.string().allow('').allow(null),
    affect_price: joi_1.default.number().allow(null).default(null),
    order: joi_1.default.number().integer().min(0).default(9999),
    affect_type: joi_1.default.number().integer().min(0).max(1).default(0)
});
// Schema for updating a product option value
exports.updateOptionValueSchema = joi_1.default.object({
    option_id: joi_1.default.number().integer().positive(),
    option_value: joi_1.default.string().allow('').allow(null),
    affect_price: joi_1.default.number().allow(null),
    order: joi_1.default.number().integer().min(0),
    affect_type: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
