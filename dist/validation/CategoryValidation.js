"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCategorySchema = exports.createCategorySchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a category
exports.createCategorySchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    parent_id: joi_1.default.number().integer().min(0).default(0),
    description: joi_1.default.string().max(400).allow(null, ''),
    status: joi_1.default.string().max(60).default('published'),
    author_id: joi_1.default.number().integer().positive().allow(null),
    author_type: joi_1.default.string().max(255).default('Botble\\ACL\\Models\\User'),
    icon: joi_1.default.string().max(60).allow(null, ''),
    order: joi_1.default.number().integer().min(0).default(0),
    is_featured: joi_1.default.number().integer().min(0).max(1).default(0),
    is_default: joi_1.default.number().integer().min(0).max(1).default(0)
});
// Schema for updating a category
exports.updateCategorySchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    parent_id: joi_1.default.number().integer().min(0),
    description: joi_1.default.string().max(400).allow(null, ''),
    status: joi_1.default.string().max(60),
    author_id: joi_1.default.number().integer().positive().allow(null),
    author_type: joi_1.default.string().max(255),
    icon: joi_1.default.string().max(60).allow(null, ''),
    order: joi_1.default.number().integer().min(0),
    is_featured: joi_1.default.number().integer().min(0).max(1),
    is_default: joi_1.default.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided
