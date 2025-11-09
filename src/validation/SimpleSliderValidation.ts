import Joi from 'joi';

export const createSimpleSliderSchema = Joi.object({
    name: Joi.string().max(120).required(),
    key: Joi.string().max(120).required(),
    description: Joi.string().max(255).allow(null, ''),
    status: Joi.string().max(60).default('published')
    });

export const updateSimpleSliderSchema = Joi.object({
    name: Joi.string().max(120),
    key: Joi.string().max(120),
    description: Joi.string().max(255).allow(null, ''),
    status: Joi.string().max(60)
    }).min(1);

export const createSimpleSliderItemSchema = Joi.object({
    simple_slider_id: Joi.number().integer().positive().required(),
    title: Joi.string().max(255).allow(null, ''),
    image: Joi.string().max(255).required(),
    link: Joi.string().max(255).allow(null, ''),
    description: Joi.string().allow(null, ''),
    order: Joi.number().integer().min(0).default(0)
    });

export const updateSimpleSliderItemSchema = Joi.object({
    simple_slider_id: Joi.number().integer().positive(),
    title: Joi.string().max(255).allow(null, ''),
    image: Joi.string().max(255),
    link: Joi.string().max(255).allow(null, ''),
    description: Joi.string().allow(null, ''),
    order: Joi.number().integer().min(0)
    }).min(1);