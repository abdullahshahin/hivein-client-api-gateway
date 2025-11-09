"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSlugSchema = exports.createSlugSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a slug
exports.createSlugSchema = joi_1.default.object({
    key: joi_1.default.string().max(255).required(),
    reference_id: joi_1.default.number().integer().positive().required(),
    reference_type: joi_1.default.string().max(255).required(),
    prefix: joi_1.default.string().max(120).allow('').default('')
});
// Schema for updating a slug
exports.updateSlugSchema = joi_1.default.object({
    key: joi_1.default.string().max(255),
    reference_id: joi_1.default.number().integer().positive(),
    reference_type: joi_1.default.string().max(255),
    prefix: joi_1.default.string().max(120).allow('')
}).min(1); // At least one field must be provided
