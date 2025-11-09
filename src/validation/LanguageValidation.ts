import Joi from 'joi';

// Schema for creating a language
export const createLanguageSchema = Joi.object({
  lang_name: Joi.string().max(120).required(),
  lang_locale: Joi.string().max(20).required(),
  lang_code: Joi.string().max(20).required(),
  lang_flag: Joi.string().max(20).allow(null),
  lang_is_default: Joi.number().integer().valid(0, 1).default(0),
  lang_order: Joi.number().integer().min(0).default(0),
  lang_is_rtl: Joi.number().integer().valid(0, 1).default(0)
});

// Schema for updating a language
export const updateLanguageSchema = Joi.object({
  lang_name: Joi.string().max(120),
  lang_locale: Joi.string().max(20),
  lang_code: Joi.string().max(20),
  lang_flag: Joi.string().max(20).allow(null),
  lang_is_default: Joi.number().integer().valid(0, 1),
  lang_order: Joi.number().integer().min(0),
  lang_is_rtl: Joi.number().integer().valid(0, 1)
}).min(1); // At least one field must be provided