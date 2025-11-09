import Joi from 'joi';

// Schema for creating a tag
export const createTagSchema = Joi.object({
  name: Joi.string().max(120).required(),
  author_id: Joi.number().integer().positive().allow(null),
  author_type: Joi.string().max(255).default('Botble\\ACL\\Models\\User'),
  description: Joi.string().max(400).allow('').default(''),
  status: Joi.string().max(60).valid('published', 'draft', 'pending').default('published')
});

// Schema for updating a tag
export const updateTagSchema = Joi.object({
  name: Joi.string().max(120),
  author_id: Joi.number().integer().positive().allow(null),
  author_type: Joi.string().max(255),
  description: Joi.string().max(400).allow(''),
  status: Joi.string().max(60).valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided