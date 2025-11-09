import Joi from 'joi';

// Schema for creating a product option
export const createOptionSchema = Joi.object({
  name: Joi.string().max(191).required(),
  option_type: Joi.string().max(191).allow('').allow(null),
  product_id: Joi.number().integer().positive().required(),
  order: Joi.number().integer().min(0).default(9999),
  required: Joi.number().integer().min(0).max(1).default(0)
});

// Schema for updating a product option
export const updateOptionSchema = Joi.object({
  name: Joi.string().max(191),
  option_type: Joi.string().max(191).allow('').allow(null),
  product_id: Joi.number().integer().positive(),
  order: Joi.number().integer().min(0),
  required: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided

// Schema for creating a product option value
export const createOptionValueSchema = Joi.object({
  option_id: Joi.number().integer().positive().required(),
  option_value: Joi.string().allow('').allow(null),
  affect_price: Joi.number().allow(null).default(null),
  order: Joi.number().integer().min(0).default(9999),
  affect_type: Joi.number().integer().min(0).max(1).default(0)
});

// Schema for updating a product option value
export const updateOptionValueSchema = Joi.object({
  option_id: Joi.number().integer().positive(),
  option_value: Joi.string().allow('').allow(null),
  affect_price: Joi.number().allow(null),
  order: Joi.number().integer().min(0),
  affect_type: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided