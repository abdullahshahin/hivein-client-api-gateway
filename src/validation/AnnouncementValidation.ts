import Joi from 'joi';

// Schema for creating an announcement
export const createAnnouncementSchema = Joi.object({
  name: Joi.string().max(191).required(),
  content: Joi.string().required(),
  has_action: Joi.boolean().default(false),
  action_label: Joi.string().max(60).allow(null).when('has_action', {
    is: true,
    then: Joi.required(),
    otherwise: Joi.optional()
  }),
  action_url: Joi.string().max(400).allow(null),
  action_open_new_tab: Joi.boolean().default(false),
  dismissible: Joi.boolean().default(false),
  start_date: Joi.date().allow(null),
  end_date: Joi.date().allow(null).when('start_date', {
    is: Joi.exist(),
    then: Joi.date().min(Joi.ref('start_date')),
    otherwise: Joi.optional()
  }),
  is_active: Joi.boolean().default(true)
});

// Schema for updating an announcement
export const updateAnnouncementSchema = Joi.object({
  name: Joi.string().max(191),
  content: Joi.string(),
  has_action: Joi.boolean(),
  action_label: Joi.string().max(60).allow(null),
  action_url: Joi.string().max(400).allow(null),
  action_open_new_tab: Joi.boolean(),
  dismissible: Joi.boolean(),
  start_date: Joi.date().allow(null),
  end_date: Joi.date().allow(null),
  is_active: Joi.boolean()
}).min(1); // At least one field must be provided