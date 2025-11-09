import Joi from 'joi';

// Schema for creating a product category
export const createProductCategorySchema = Joi.object({
  name: Joi.string().max(191).required(),
  parent_id: Joi.number().integer().min(0).default(0),
  description: Joi.string().allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending').default('published'),
  order: Joi.number().integer().min(0).default(0),
  image: Joi.string().max(255).allow('').allow(null),
  is_featured: Joi.number().integer().min(0).max(1).default(0),
  icon: Joi.string().max(191).allow('').allow(null),
  icon_image: Joi.string().max(191).allow('').allow(null)
});

// Schema for updating a product category
export const updateProductCategorySchema = Joi.object({
  name: Joi.string().max(191),
  parent_id: Joi.number().integer().min(0),
  description: Joi.string().allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending'),
  order: Joi.number().integer().min(0),
  image: Joi.string().max(255).allow('').allow(null),
  is_featured: Joi.number().integer().min(0).max(1),
  icon: Joi.string().max(191).allow('').allow(null),
  icon_image: Joi.string().max(191).allow('').allow(null)
}).min(1); // At least one field must be provided

// Schema for updating category positions
export const updatePositionsSchema = Joi.object({
  positions: Joi.array().items(
    Joi.object({
      id: Joi.number().integer().positive().required(),
      order: Joi.number().integer().min(0).required()
    })
  ).required()
});