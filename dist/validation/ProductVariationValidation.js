"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVariationItemsSchema = exports.updateVariationSchema = exports.createVariationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a product variation
exports.createVariationSchema = joi_1.default.object({
    product_id: joi_1.default.number().integer().positive().allow(null),
    configurable_product_id: joi_1.default.number().integer().positive().required(),
    is_default: joi_1.default.number().integer().min(0).max(1).default(0)
});
// Schema for updating a product variation
exports.updateVariationSchema = joi_1.default.object({
    product_id: joi_1.default.number().integer().positive().allow(null),
    configurable_product_id: joi_1.default.number().integer().positive(),
    is_default: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
// Schema for updating variation items
exports.updateVariationItemsSchema = joi_1.default.object({
    attribute_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
