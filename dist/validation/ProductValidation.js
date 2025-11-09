"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTagsSchema = exports.updateLabelsSchema = exports.updateStockSchema = exports.updateCollectionsSchema = exports.updateCategoriesSchema = exports.updateProductSchema = exports.createProductSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product
exports.createProductSchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    description: joi_1.default.string().allow('').allow(null),
    content: joi_1.default.string().allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending').default('published'),
    images: joi_1.default.string().allow('').allow(null),
    sku: joi_1.default.string().max(191).allow('').allow(null),
    order: joi_1.default.number().integer().min(0).default(0),
    quantity: joi_1.default.number().integer().min(0).allow(null),
    allow_checkout_when_out_of_stock: joi_1.default.number().integer().min(0).max(1).default(0),
    with_storehouse_management: joi_1.default.number().integer().min(0).max(1).default(0),
    is_featured: joi_1.default.number().integer().min(0).max(1).default(0),
    brand_id: joi_1.default.number().integer().positive().allow(null),
    is_variation: joi_1.default.number().integer().min(0).max(1).default(0),
    sale_type: joi_1.default.number().integer().min(0).default(0),
    price: joi_1.default.number().min(0).allow(null),
    sale_price: joi_1.default.number().min(0).allow(null),
    start_date: joi_1.default.date().allow(null),
    end_date: joi_1.default.date().allow(null),
    length: joi_1.default.number().min(0).allow(null),
    wide: joi_1.default.number().min(0).allow(null),
    height: joi_1.default.number().min(0).allow(null),
    weight: joi_1.default.number().min(0).allow(null),
    tax_id: joi_1.default.number().integer().positive().allow(null),
    views: joi_1.default.number().integer().min(0).default(0),
    stock_status: joi_1.default.string().valid('in_stock', 'out_of_stock', 'on_backorder').default('in_stock'),
    created_by_id: joi_1.default.number().integer().min(0).default(0),
    created_by_type: joi_1.default.string().max(255).default('Botble\\ACL\\Models\\User'),
    image: joi_1.default.string().max(255).allow('').allow(null),
    product_type: joi_1.default.string().valid('physical', 'digital').default('physical'),
    barcode: joi_1.default.string().max(50).allow('').allow(null),
    cost_per_item: joi_1.default.number().min(0).allow(null),
    generate_license_code: joi_1.default.number().integer().min(0).max(1).default(0)
});
// Schema for updating a product
exports.updateProductSchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    description: joi_1.default.string().allow('').allow(null),
    content: joi_1.default.string().allow('').allow(null),
    status: joi_1.default.string().valid('published', 'draft', 'pending'),
    images: joi_1.default.string().allow('').allow(null),
    sku: joi_1.default.string().max(191).allow('').allow(null),
    order: joi_1.default.number().integer().min(0),
    quantity: joi_1.default.number().integer().min(0).allow(null),
    allow_checkout_when_out_of_stock: joi_1.default.number().integer().min(0).max(1),
    with_storehouse_management: joi_1.default.number().integer().min(0).max(1),
    is_featured: joi_1.default.number().integer().min(0).max(1),
    brand_id: joi_1.default.number().integer().positive().allow(null),
    is_variation: joi_1.default.number().integer().min(0).max(1),
    sale_type: joi_1.default.number().integer().min(0),
    price: joi_1.default.number().min(0).allow(null),
    sale_price: joi_1.default.number().min(0).allow(null),
    start_date: joi_1.default.date().allow(null),
    end_date: joi_1.default.date().allow(null),
    length: joi_1.default.number().min(0).allow(null),
    wide: joi_1.default.number().min(0).allow(null),
    height: joi_1.default.number().min(0).allow(null),
    weight: joi_1.default.number().min(0).allow(null),
    tax_id: joi_1.default.number().integer().positive().allow(null),
    views: joi_1.default.number().integer().min(0),
    stock_status: joi_1.default.string().valid('in_stock', 'out_of_stock', 'on_backorder'),
    created_by_id: joi_1.default.number().integer().min(0),
    created_by_type: joi_1.default.string().max(255),
    image: joi_1.default.string().max(255).allow('').allow(null),
    product_type: joi_1.default.string().valid('physical', 'digital'),
    barcode: joi_1.default.string().max(50).allow('').allow(null),
    cost_per_item: joi_1.default.number().min(0).allow(null),
    generate_license_code: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
// Schema for updating product categories
exports.updateCategoriesSchema = joi_1.default.object({
    category_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
// Schema for updating product collections
exports.updateCollectionsSchema = joi_1.default.object({
    collection_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
// Schema for updating product stock
exports.updateStockSchema = joi_1.default.object({
    quantity: joi_1.default.number().integer().min(0).required(),
    stock_status: joi_1.default.string().valid('in_stock', 'out_of_stock', 'on_backorder')
});
// Schema for updating product labels
exports.updateLabelsSchema = joi_1.default.object({
    label_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
// Schema for updating product tags
exports.updateTagsSchema = joi_1.default.object({
    tag_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
