import Joi from 'joi';

export const createWidgetSchema = Joi.object({
    widget_id: Joi.string().max(120).required(),
    sidebar_id: Joi.string().max(120).required(),
    theme: Joi.string().max(120).required(),
    position: Joi.number().integer().min(0).default(0),
    data: Joi.string().allow(null, '')
    });
    
export const updateWidgetSchema = Joi.object({
    widget_id: Joi.string().max(120),
    sidebar_id: Joi.string().max(120),
    theme: Joi.string().max(120),
    position: Joi.number().integer().min(0),
    data: Joi.string().allow(null, '')
    }).min(1);