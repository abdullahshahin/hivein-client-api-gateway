"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTestimonialSchema = exports.createTestimonialSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a testimonial
exports.createTestimonialSchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    content: joi_1.default.string().required(),
    image: joi_1.default.string().max(255).allow(null),
    company: joi_1.default.string().max(120).allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending').default('published')
});
// Schema for updating a testimonial
exports.updateTestimonialSchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    content: joi_1.default.string(),
    image: joi_1.default.string().max(255).allow(null),
    company: joi_1.default.string().max(120).allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided
