"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTagSchema = exports.createTagSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a tag
exports.createTagSchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    author_id: joi_1.default.number().integer().positive().allow(null),
    author_type: joi_1.default.string().max(255).default('Botble\\ACL\\Models\\User'),
    description: joi_1.default.string().max(400).allow('').default(''),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending').default('published')
});
// Schema for updating a tag
exports.updateTagSchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    author_id: joi_1.default.number().integer().positive().allow(null),
    author_type: joi_1.default.string().max(255),
    description: joi_1.default.string().max(400).allow(''),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided
