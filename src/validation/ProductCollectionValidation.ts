import Joi from 'joi';

// Schema for creating a product collection
export const createProductCollectionSchema = Joi.object({
  name: Joi.string().max(191).required(),
  slug: Joi.string().max(191),
  description: Joi.string().max(400).allow('').allow(null),
  image: Joi.string().max(255).allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending').default('published'),
  is_featured: Joi.number().integer().min(0).max(1).default(0)
});

// Schema for updating a product collection
export const updateProductCollectionSchema = Joi.object({
  name: Joi.string().max(191),
  slug: Joi.string().max(191),
  description: Joi.string().max(400).allow('').allow(null),
  image: Joi.string().max(255).allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending'),
  is_featured: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided

// Schema for updating collection products
export const updateCollectionProductsSchema = Joi.object({
  product_ids: Joi.array().items(Joi.number().integer().positive()).required()
});