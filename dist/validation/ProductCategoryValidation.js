"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePositionsSchema = exports.updateProductCategorySchema = exports.createProductCategorySchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product category
exports.createProductCategorySchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    parent_id: joi_1.default.number().integer().min(0).default(0),
    description: joi_1.default.string().allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending').default('published'),
    order: joi_1.default.number().integer().min(0).default(0),
    image: joi_1.default.string().max(255).allow('').allow(null),
    is_featured: joi_1.default.number().integer().min(0).max(1).default(0),
    icon: joi_1.default.string().max(191).allow('').allow(null),
    icon_image: joi_1.default.string().max(191).allow('').allow(null)
});
// Schema for updating a product category
exports.updateProductCategorySchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    parent_id: joi_1.default.number().integer().min(0),
    description: joi_1.default.string().allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending'),
    order: joi_1.default.number().integer().min(0),
    image: joi_1.default.string().max(255).allow('').allow(null),
    is_featured: joi_1.default.number().integer().min(0).max(1),
    icon: joi_1.default.string().max(191).allow('').allow(null),
    icon_image: joi_1.default.string().max(191).allow('').allow(null)
}).min(1); // At least one field must be provided
// Schema for updating category positions
exports.updatePositionsSchema = joi_1.default.object({
    positions: joi_1.default.array().items(joi_1.default.object({
        id: joi_1.default.number().integer().positive().required(),
        order: joi_1.default.number().integer().min(0).required()
    })).required()
});
