// validation/pageValidation.ts
import Joi from 'joi';

// Schema for shortcode attributes
const shortcodeAttributeSchema = Joi.object().pattern(
  Joi.string(),
  Joi.alternatives().try(
    Joi.string(),
    Joi.number(),
    Joi.boolean(),
    Joi.array().items(Joi.alternatives().try(Joi.string(), Joi.number()), Joi.object()),
    Joi.object()
  )
);

// Schema for individual shortcode
const shortcodeSchema = Joi.object({
  name: Joi.string().required(),
  attributes: shortcodeAttributeSchema.required()
});

// Schema for content_json array
const contentJsonSchema = Joi.array().items(shortcodeSchema);

// Schema for creating a page
export const createPageSchema = Joi.object({
  name: Joi.string().max(120).required(),
  content: Joi.string().allow(null, ''),
  content_json: contentJsonSchema,
  user_id: Joi.number().integer().positive().allow(null),
  image: Joi.string().max(255).allow(null, ''),
  template: Joi.string().max(60).allow(null, ''),
  description: Joi.string().max(400).allow(null, ''),
  status: Joi.string().max(60).default('published')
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
export const updatePageSchema = Joi.object({
  name: Joi.string().max(120),
  content: Joi.string().allow(null, ''),
  content_json: contentJsonSchema,
  user_id: Joi.number().integer().positive().allow(null),
  image: Joi.string().max(255).allow(null, ''),
  template: Joi.string().max(60).allow(null, ''),
  description: Joi.string().max(400).allow(null, ''),
  status: Joi.string().max(60)
}).min(1); // At least one field must be provided

// Schema for shortcode validation endpoint
export const validateShortcodeSchema = Joi.object({
  content: Joi.string().required()
});

// Schema for shortcode conversion endpoint
export const convertShortcodeSchema = Joi.object({
  content: Joi.string(),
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
export const shortcodeSearchSchema = Joi.object({
  shortcode: Joi.string().required()
});