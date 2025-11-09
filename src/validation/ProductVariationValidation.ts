import Joi from 'joi';

// Schema for creating a product variation
export const createVariationSchema = Joi.object({
  product_id: Joi.number().integer().positive().allow(null),
  configurable_product_id: Joi.number().integer().positive().required(),
  is_default: Joi.number().integer().min(0).max(1).default(0)
});

// Schema for updating a product variation
export const updateVariationSchema = Joi.object({
  product_id: Joi.number().integer().positive().allow(null),
  configurable_product_id: Joi.number().integer().positive(),
  is_default: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided

// Schema for updating variation items
export const updateVariationItemsSchema = Joi.object({
  attribute_ids: Joi.array().items(Joi.number().integer().positive()).required()
});