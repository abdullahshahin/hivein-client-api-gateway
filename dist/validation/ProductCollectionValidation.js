"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCollectionProductsSchema = exports.updateProductCollectionSchema = exports.createProductCollectionSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product collection
exports.createProductCollectionSchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    slug: joi_1.default.string().max(191),
    description: joi_1.default.string().max(400).allow('').allow(null),
    image: joi_1.default.string().max(255).allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending').default('published'),
    is_featured: joi_1.default.number().integer().min(0).max(1).default(0)
});
// Schema for updating a product collection
exports.updateProductCollectionSchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    slug: joi_1.default.string().max(191),
    description: joi_1.default.string().max(400).allow('').allow(null),
    image: joi_1.default.string().max(255).allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending'),
    is_featured: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
// Schema for updating collection products
exports.updateCollectionProductsSchema = joi_1.default.object({
    product_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
