"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductCrossSalesSchema = exports.updateCrossSaleSchema = exports.createCrossSaleSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a cross-sale relation
exports.createCrossSaleSchema = joi_1.default.object({
    from_product_id: joi_1.default.number().integer().positive().required(),
    to_product_id: joi_1.default.number().integer().positive().required(),
    is_variant: joi_1.default.number().integer().min(0).max(1).default(0),
    price: joi_1.default.number().min(0).default(0.00),
    price_type: joi_1.default.string().valid('fixed', 'percent').default('fixed'),
    apply_to_all_variations: joi_1.default.number().integer().min(0).max(1).default(1)
});
// Schema for updating a cross-sale relation
exports.updateCrossSaleSchema = joi_1.default.object({
    is_variant: joi_1.default.number().integer().min(0).max(1),
    price: joi_1.default.number().min(0),
    price_type: joi_1.default.string().valid('fixed', 'percent'),
    apply_to_all_variations: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
// Schema for bulk updating product cross-sales
exports.updateProductCrossSalesSchema = joi_1.default.object({
    relations: joi_1.default.array().items(joi_1.default.object({
        to_product_id: joi_1.default.number().integer().positive().required(),
        is_variant: joi_1.default.number().integer().min(0).max(1).default(0),
        price: joi_1.default.number().min(0).default(0.00),
        price_type: joi_1.default.string().valid('fixed', 'percent').default('fixed'),
        apply_to_all_variations: joi_1.default.number().integer().min(0).max(1).default(1)
    })).required()
});
