import Joi from 'joi';

// Schema for creating a slug
export const createSlugSchema = Joi.object({
  key: Joi.string().max(255).required(),
  reference_id: Joi.number().integer().positive().required(),
  reference_type: Joi.string().max(255).required(),
  prefix: Joi.string().max(120).allow('').default('')
});

// Schema for updating a slug
export const updateSlugSchema = Joi.object({
  key: Joi.string().max(255),
  reference_id: Joi.number().integer().positive(),
  reference_type: Joi.string().max(255),
  prefix: Joi.string().max(120).allow('')
}).min(1); // At least one field must be provided