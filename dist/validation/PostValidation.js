"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePostCategoriesSchema = exports.updatePostTagsSchema = exports.updatePostSchema = exports.createPostSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a post
exports.createPostSchema = joi_1.default.object({
    name: joi_1.default.string().max(255).required(),
    description: joi_1.default.string().max(400).allow(null),
    content: joi_1.default.string().allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending').default('published'),
    author_id: joi_1.default.number().integer().positive().allow(null),
    author_type: joi_1.default.string().max(255).default('Botble\\ACL\\Models\\User'),
    is_featured: joi_1.default.number().integer().valid(0, 1).default(0),
    image: joi_1.default.string().max(255).allow(null),
    format_type: joi_1.default.string().max(30).allow(null),
    tag_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()),
    category_ids: joi_1.default.array().items(joi_1.default.number().integer().positive())
});
// Schema for updating a post
exports.updatePostSchema = joi_1.default.object({
    name: joi_1.default.string().max(255),
    description: joi_1.default.string().max(400).allow(null),
    content: joi_1.default.string().allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending'),
    author_id: joi_1.default.number().integer().positive().allow(null),
    author_type: joi_1.default.string().max(255),
    is_featured: joi_1.default.number().integer().valid(0, 1),
    image: joi_1.default.string().max(255).allow(null),
    format_type: joi_1.default.string().max(30).allow(null),
    tag_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()),
    category_ids: joi_1.default.array().items(joi_1.default.number().integer().positive())
}).min(1); // At least one field must be provided
// Schema for updating post tags
exports.updatePostTagsSchema = joi_1.default.object({
    tag_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
// Schema for updating post categories
exports.updatePostCategoriesSchema = joi_1.default.object({
    category_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).required()
});
