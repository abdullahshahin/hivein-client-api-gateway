"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePositionsSchema = exports.updateMenuNodeSchema = exports.createMenuNodeSchema = exports.updateMenuSchema = exports.createMenuSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a menu
exports.createMenuSchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    slug: joi_1.default.string().max(120).allow(null, ''),
    status: joi_1.default.string().max(60).default('published')
});
// Schema for updating a menu
exports.updateMenuSchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    slug: joi_1.default.string().max(120).allow(null, ''),
    status: joi_1.default.string().max(60)
}).min(1); // At least one field must be provided
// Schema for creating a menu node
exports.createMenuNodeSchema = joi_1.default.object({
    menu_id: joi_1.default.number().integer().positive().required(),
    parent_id: joi_1.default.number().integer().min(0).default(0),
    reference_id: joi_1.default.number().integer().positive().allow(null),
    reference_type: joi_1.default.string().max(255).allow(null, ''),
    url: joi_1.default.string().max(120).allow(null, ''),
    icon_font: joi_1.default.string().max(50).allow(null, ''),
    position: joi_1.default.number().integer().min(0).default(0),
    title: joi_1.default.string().max(120).allow(null, ''),
    css_class: joi_1.default.string().max(120).allow(null, ''),
    target: joi_1.default.string().max(20).default('_self')
});
// Schema for updating a menu node
exports.updateMenuNodeSchema = joi_1.default.object({
    menu_id: joi_1.default.number().integer().positive(),
    parent_id: joi_1.default.number().integer().min(0),
    reference_id: joi_1.default.number().integer().positive().allow(null),
    reference_type: joi_1.default.string().max(255).allow(null, ''),
    url: joi_1.default.string().max(120).allow(null, ''),
    icon_font: joi_1.default.string().max(50).allow(null, ''),
    position: joi_1.default.number().integer().min(0),
    title: joi_1.default.string().max(120).allow(null, ''),
    css_class: joi_1.default.string().max(120).allow(null, ''),
    target: joi_1.default.string().max(20)
}).min(1); // At least one field must be provided
// Schema for updating positions
exports.updatePositionsSchema = joi_1.default.object({
    nodes: joi_1.default.array().items(joi_1.default.object({
        id: joi_1.default.number().integer().positive().required(),
        position: joi_1.default.number().integer().min(0).required()
    })).required().min(1)
});
