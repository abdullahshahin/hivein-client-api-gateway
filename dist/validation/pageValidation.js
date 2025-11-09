"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.shortcodeSearchSchema = exports.convertShortcodeSchema = exports.validateShortcodeSchema = exports.updatePageSchema = exports.createPageSchema = void 0;
// validation/pageValidation.ts
const joi_1 = __importDefault(require("joi"));
// Schema for shortcode attributes
const shortcodeAttributeSchema = joi_1.default.object().pattern(joi_1.default.string(), joi_1.default.alternatives().try(joi_1.default.string(), joi_1.default.number(), joi_1.default.boolean(), joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.string(), joi_1.default.number()), joi_1.default.object()), joi_1.default.object()));
// Schema for individual shortcode
const shortcodeSchema = joi_1.default.object({
    name: joi_1.default.string().required(),
    attributes: shortcodeAttributeSchema.required()
});
// Schema for content_json array
const contentJsonSchema = joi_1.default.array().items(shortcodeSchema);
// Schema for creating a page
exports.createPageSchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    content: joi_1.default.string().allow(null, ''),
    content_json: contentJsonSchema,
    user_id: joi_1.default.number().integer().positive().allow(null),
    image: joi_1.default.string().max(255).allow(null, ''),
    template: joi_1.default.string().max(60).allow(null, ''),
    description: joi_1.default.string().max(400).allow(null, ''),
    status: joi_1.default.string().max(60).default('published')
}).custom((value, helpers) => {
    // Validate that either content or content_json is provided (or both)
    if (!value.content && !value.content_json) {
        return helpers.error('custom.missingContent');
    }
    return value;
}, 'Content validation').messages({
    'custom.missingContent': 'Either content or content_json must be provided'
});
// Schema for updating a page
exports.updatePageSchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    content: joi_1.default.string().allow(null, ''),
    content_json: contentJsonSchema,
    user_id: joi_1.default.number().integer().positive().allow(null),
    image: joi_1.default.string().max(255).allow(null, ''),
    template: joi_1.default.string().max(60).allow(null, ''),
    description: joi_1.default.string().max(400).allow(null, ''),
    status: joi_1.default.string().max(60)
}).min(1); // At least one field must be provided
// Schema for shortcode validation endpoint
exports.validateShortcodeSchema = joi_1.default.object({
    content: joi_1.default.string().required()
});
// Schema for shortcode conversion endpoint
exports.convertShortcodeSchema = joi_1.default.object({
    content: joi_1.default.string(),
    content_json: contentJsonSchema
}).custom((value, helpers) => {
    // Validate that either content or content_json is provided (or both)
    if (!value.content && !value.content_json) {
        return helpers.error('custom.missingInput');
    }
    return value;
}, 'Conversion input validation').messages({
    'custom.missingInput': 'Either content or content_json must be provided for conversion'
});
// Schema for shortcode search
exports.shortcodeSearchSchema = joi_1.default.object({
    shortcode: joi_1.default.string().required()
});
