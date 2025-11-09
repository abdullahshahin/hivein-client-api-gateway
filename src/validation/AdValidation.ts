import Joi from 'joi';

// Schema for creating an ad
export const createAdSchema = Joi.object({
  name: Joi.string().max(255).required(),
  expired_at: Joi.date().allow(null),
  location: Joi.string().max(120).allow(null),
  key: Joi.string().max(120).required(),
  image: Joi.string().max(255).allow(null),
  url: Joi.string().max(255).allow(null),
  clicked: Joi.number().integer().min(0).default(0),
  order: Joi.number().integer().min(0).default(0),
  status: Joi.string().max(60).valid('published', 'draft', 'inactive').default('published'),
  open_in_new_tab: Joi.boolean().default(true),
  tablet_image: Joi.string().max(255).allow(null),
  mobile_image: Joi.string().max(255).allow(null)
});

// Schema for updating an ad
export const updateAdSchema = Joi.object({
  name: Joi.string().max(255),
  expired_at: Joi.date().allow(null),
  location: Joi.string().max(120).allow(null),
  key: Joi.string().max(120),
  image: Joi.string().max(255).allow(null),
  url: Joi.string().max(255).allow(null),
  clicked: Joi.number().integer().min(0),
  order: Joi.number().integer().min(0),
  status: Joi.string().max(60).valid('published', 'draft', 'inactive'),
  open_in_new_tab: Joi.boolean(),
  tablet_image: Joi.string().max(255).allow(null),
  mobile_image: Joi.string().max(255).allow(null)
}).min(1); // At least one field must be provided