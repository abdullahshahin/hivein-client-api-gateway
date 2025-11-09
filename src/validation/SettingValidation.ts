import Joi from 'joi';

export const createSettingSchema = Joi.object({
  key: Joi.string().max(255).required(),
  value: Joi.string().allow(null, '')
});

export const updateSettingSchema = Joi.object({
  key: Joi.string().max(255),
  value: Joi.string().allow(null, '')
}).min(1);