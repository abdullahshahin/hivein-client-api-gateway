import Joi from 'joi';

// Schema for creating a menu
export const createMenuSchema = Joi.object({
  name: Joi.string().max(120).required(),
  slug: Joi.string().max(120).allow(null, ''),
  status: Joi.string().max(60).default('published')
});

// Schema for updating a menu
export const updateMenuSchema = Joi.object({
  name: Joi.string().max(120),
  slug: Joi.string().max(120).allow(null, ''),
  status: Joi.string().max(60)
}).min(1); // At least one field must be provided

// Schema for creating a menu node
export const createMenuNodeSchema = Joi.object({
  menu_id: Joi.number().integer().positive().required(),
  parent_id: Joi.number().integer().min(0).default(0),
  reference_id: Joi.number().integer().positive().allow(null),
  reference_type: Joi.string().max(255).allow(null, ''),
  url: Joi.string().max(120).allow(null, ''),
  icon_font: Joi.string().max(50).allow(null, ''),
  position: Joi.number().integer().min(0).default(0),
  title: Joi.string().max(120).allow(null, ''),
  css_class: Joi.string().max(120).allow(null, ''),
  target: Joi.string().max(20).default('_self')
});

// Schema for updating a menu node
export const updateMenuNodeSchema = Joi.object({
  menu_id: Joi.number().integer().positive(),
  parent_id: Joi.number().integer().min(0),
  reference_id: Joi.number().integer().positive().allow(null),
  reference_type: Joi.string().max(255).allow(null, ''),
  url: Joi.string().max(120).allow(null, ''),
  icon_font: Joi.string().max(50).allow(null, ''),
  position: Joi.number().integer().min(0),
  title: Joi.string().max(120).allow(null, ''),
  css_class: Joi.string().max(120).allow(null, ''),
  target: Joi.string().max(20)
}).min(1); // At least one field must be provided

// Schema for updating positions
export const updatePositionsSchema = Joi.object({
  nodes: Joi.array().items(
    Joi.object({
      id: Joi.number().integer().positive().required(),
      position: Joi.number().integer().min(0).required()
    })
  ).required().min(1)
});