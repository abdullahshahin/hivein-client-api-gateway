import Joi from 'joi';

// Schema for creating a brand
export const createBrandSchema = Joi.object({
  name: Joi.string().max(191).required(),
  description: Joi.string().allow(null),
  website: Joi.string().max(255).uri().allow(null),
  logo: Joi.string().max(255).allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'inactive').default('published'),
  order: Joi.number().integer().min(0).max(255).default(0),
  is_featured: Joi.number().integer().valid(0, 1).default(0)
});

// Schema for updating a brand
export const updateBrandSchema = Joi.object({
  name: Joi.string().max(191),
  description: Joi.string().allow(null),
  website: Joi.string().max(255).uri().allow(null),
  logo: Joi.string().max(255).allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'inactive'),
  order: Joi.number().integer().min(0).max(255),
  is_featured: Joi.number().integer().valid(0, 1)
}).min(1); // At least one field must be provided