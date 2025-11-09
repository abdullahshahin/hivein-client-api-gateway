import Joi from 'joi';

// Schema for creating a team member
export const createTeamSchema = Joi.object({
  name: Joi.string().max(191).required(),
  photo: Joi.string().max(191).allow(null),
  title: Joi.string().max(191).allow(null),
  location: Joi.string().max(191).allow(null),
  socials: Joi.string().max(191).allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'pending').default('published'),
  content: Joi.string().allow(null),
  phone: Joi.string().max(15).allow(null),
  email: Joi.string().email().max(255).allow(null),
  address: Joi.string().max(255).allow(null),
  website: Joi.string().uri().max(255).allow(null),
  description: Joi.string().max(400).allow(null)
});

// Schema for updating a team member
export const updateTeamSchema = Joi.object({
  name: Joi.string().max(191),
  photo: Joi.string().max(191).allow(null),
  title: Joi.string().max(191).allow(null),
  location: Joi.string().max(191).allow(null),
  socials: Joi.string().max(191).allow(null),
  status: Joi.string().max(60).valid('published', 'draft', 'pending'),
  content: Joi.string().allow(null),
  phone: Joi.string().max(15).allow(null),
  email: Joi.string().email().max(255).allow(null),
  address: Joi.string().max(255).allow(null),
  website: Joi.string().uri().max(255).allow(null),
  description: Joi.string().max(400).allow(null)
}).min(1); // At least one field must be provided