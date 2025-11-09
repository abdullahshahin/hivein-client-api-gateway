import Joi from 'joi';

export const createFaqCategorySchema = Joi.object({
    name: Joi.string().max(120).required(),
    order: Joi.number().integer().min(0).default(0),
    status: Joi.string().max(60).default('published'),
    description: Joi.string().max(300).allow(null, '')
    });
  
export const updateFaqCategorySchema = Joi.object({
    name: Joi.string().max(120),
    order: Joi.number().integer().min(0),
    status: Joi.string().max(60),
    description: Joi.string().max(300).allow(null, '')
    }).min(1);
  
export const createFaqSchema = Joi.object({
    question: Joi.string().required(),
    answer: Joi.string().required(),
    category_id: Joi.number().integer().positive().required(),
    status: Joi.string().max(60).default('published')
    });

export const updateFaqSchema = Joi.object({
    question: Joi.string(),
    answer: Joi.string(),
    category_id: Joi.number().integer().positive(),
    status: Joi.string().max(60)
    }).min(1);