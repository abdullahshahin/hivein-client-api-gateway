"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAdSchema = exports.createAdSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating an ad
exports.createAdSchema = joi_1.default.object({
    name: joi_1.default.string().max(255).required(),
    expired_at: joi_1.default.date().allow(null),
    location: joi_1.default.string().max(120).allow(null),
    key: joi_1.default.string().max(120).required(),
    image: joi_1.default.string().max(255).allow(null),
    url: joi_1.default.string().max(255).allow(null),
    clicked: joi_1.default.number().integer().min(0).default(0),
    order: joi_1.default.number().integer().min(0).default(0),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'inactive').default('published'),
    open_in_new_tab: joi_1.default.boolean().default(true),
    tablet_image: joi_1.default.string().max(255).allow(null),
    mobile_image: joi_1.default.string().max(255).allow(null)
});
// Schema for updating an ad
exports.updateAdSchema = joi_1.default.object({
    name: joi_1.default.string().max(255),
    expired_at: joi_1.default.date().allow(null),
    location: joi_1.default.string().max(120).allow(null),
    key: joi_1.default.string().max(120),
    image: joi_1.default.string().max(255).allow(null),
    url: joi_1.default.string().max(255).allow(null),
    clicked: joi_1.default.number().integer().min(0),
    order: joi_1.default.number().integer().min(0),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'inactive'),
    open_in_new_tab: joi_1.default.boolean(),
    tablet_image: joi_1.default.string().max(255).allow(null),
    mobile_image: joi_1.default.string().max(255).allow(null)
}).min(1); // At least one field must be provided
