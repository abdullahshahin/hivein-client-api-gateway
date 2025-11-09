import Joi from 'joi';

// Schema for creating a product label
export const createProductLabelSchema = Joi.object({
  name: Joi.string().max(255).required(),
  color: Joi.string().max(120).allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending').default('published')
});

// Schema for updating a product label
export const updateProductLabelSchema = Joi.object({
  name: Joi.string().max(255),
  color: Joi.string().max(120).allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided

// Schema for updating label products
export const updateLabelProductsSchema = Joi.object({
  product_ids: Joi.array().items(Joi.number().integer().positive()).required()
});