import Joi from 'joi';

// Schema for creating a category

export const createCategorySchema = Joi.object({
  name: Joi.string().max(120).required(),
  parent_id: Joi.number().integer().min(0).default(0),
  description: Joi.string().max(400).allow(null, ''),
  status: Joi.string().max(60).default('published'),
  author_id: Joi.number().integer().positive().allow(null),
  author_type: Joi.string().max(255).default('Botble\\ACL\\Models\\User'),
  icon: Joi.string().max(60).allow(null, ''),
  order: Joi.number().integer().min(0).default(0),
  is_featured: Joi.number().integer().min(0).max(1).default(0),
  is_default: Joi.number().integer().min(0).max(1).default(0)
});

// Schema for updating a category
export const updateCategorySchema = Joi.object({
  name: Joi.string().max(120),
  parent_id: Joi.number().integer().min(0),
  description: Joi.string().max(400).allow(null, ''),
  status: Joi.string().max(60),
  author_id: Joi.number().integer().positive().allow(null),
  author_type: Joi.string().max(255),
  icon: Joi.string().max(60).allow(null, ''),
  order: Joi.number().integer().min(0),
  is_featured: Joi.number().integer().min(0).max(1),
  is_default: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided