"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTagProductsSchema = exports.updateProductTagSchema = exports.createProductTagSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product tag
exports.createProductTagSchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    description: joi_1.default.string().max(400).allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending').default('published')
});
// Schema for updating a product tag
exports.updateProductTagSchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    description: joi_1.default.string().max(400).allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided
// Schema for updating tag products
exports.updateTagProductsSchema = joi_1.default.object({
    product_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
