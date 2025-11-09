"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBrandSchema = exports.createBrandSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a brand
exports.createBrandSchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    description: joi_1.default.string().allow(null),
    website: joi_1.default.string().max(255).uri().allow(null),
    logo: joi_1.default.string().max(255).allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'inactive').default('published'),
    order: joi_1.default.number().integer().min(0).max(255).default(0),
    is_featured: joi_1.default.number().integer().valid(0, 1).default(0)
});
// Schema for updating a brand
exports.updateBrandSchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    description: joi_1.default.string().allow(null),
    website: joi_1.default.string().max(255).uri().allow(null),
    logo: joi_1.default.string().max(255).allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'inactive'),
    order: joi_1.default.number().integer().min(0).max(255),
    is_featured: joi_1.default.number().integer().valid(0, 1)
}).min(1); // At least one field must be provided
