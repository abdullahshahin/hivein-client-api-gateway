"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLabelProductsSchema = exports.updateProductLabelSchema = exports.createProductLabelSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product label
exports.createProductLabelSchema = joi_1.default.object({
    name: joi_1.default.string().max(255).required(),
    color: joi_1.default.string().max(120).allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending').default('published')
});
// Schema for updating a product label
exports.updateProductLabelSchema = joi_1.default.object({
    name: joi_1.default.string().max(255),
    color: joi_1.default.string().max(120).allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided
// Schema for updating label products
exports.updateLabelProductsSchema = joi_1.default.object({
    product_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
