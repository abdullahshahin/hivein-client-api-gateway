import Joi from 'joi';

// Schema for creating a product tag
export const createProductTagSchema = Joi.object({
  name: Joi.string().max(120).required(),
  description: Joi.string().max(400).allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending').default('published')
});

// Schema for updating a product tag
export const updateProductTagSchema = Joi.object({
  name: Joi.string().max(120),
  description: Joi.string().max(400).allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided

// Schema for updating tag products
export const updateTagProductsSchema = Joi.object({
  product_ids: Joi.array().items(Joi.number().integer().positive()).required()
});