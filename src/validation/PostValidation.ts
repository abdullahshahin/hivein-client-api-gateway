import Joi from 'joi';

// Schema for creating a post
export const createPostSchema = Joi.object({
  name: Joi.string().max(255).required(),
  description: Joi.string().max(400).allow(null),
  content: Joi.string().allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'pending').default('published'),
  author_id: Joi.number().integer().positive().allow(null),
  author_type: Joi.string().max(255).default('Botble\\ACL\\Models\\User'),
  is_featured: Joi.number().integer().valid(0, 1).default(0),
  image: Joi.string().max(255).allow(null),
  format_type: Joi.string().max(30).allow(null),
  tag_ids: Joi.array().items(Joi.number().integer().positive()),
  category_ids: Joi.array().items(Joi.number().integer().positive())
});

// Schema for updating a post
export const updatePostSchema = Joi.object({
  name: Joi.string().max(255),
  description: Joi.string().max(400).allow(null),
  content: Joi.string().allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'pending'),
  author_id: Joi.number().integer().positive().allow(null),
  author_type: Joi.string().max(255),
  is_featured: Joi.number().integer().valid(0, 1),
  image: Joi.string().max(255).allow(null),
  format_type: Joi.string().max(30).allow(null),
  tag_ids: Joi.array().items(Joi.number().integer().positive()),
  category_ids: Joi.array().items(Joi.number().integer().positive())
}).min(1); // At least one field must be provided

// Schema for updating post tags
export const updatePostTagsSchema = Joi.object({
  tag_ids: Joi.array().items(Joi.number().integer().positive()).required()
});

// Schema for updating post categories
export const updatePostCategoriesSchema = Joi.object({
  category_ids: Joi.array().items(Joi.number().integer().positive()).required()
});