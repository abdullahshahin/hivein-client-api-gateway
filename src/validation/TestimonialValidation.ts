import Joi from 'joi';

// Schema for creating a testimonial
export const createTestimonialSchema = Joi.object({
  name: Joi.string().max(120).required(),
  content: Joi.string().required(),
  image: Joi.string().max(255).allow(null),
  company: Joi.string().max(120).allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'pending').default('published')
});

// Schema for updating a testimonial
export const updateTestimonialSchema = Joi.object({
  name: Joi.string().max(120),
  content: Joi.string(),
  image: Joi.string().max(255).allow(null),
  company: Joi.string().max(120).allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'pending')
}).min(1); // At least one field must be provided