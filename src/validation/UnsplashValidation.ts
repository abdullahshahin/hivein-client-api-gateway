import Joi from 'joi';

export const unsplashSearchValidation = Joi.object({
  q: Joi.string().required().min(1).max(200).messages({
    'string.empty': 'Search query cannot be empty',
    'string.min': 'Search query must be at least 1 character long',
    'string.max': 'Search query cannot exceed 200 characters',
    'any.required': 'Search query is required'
  }),
  page: Joi.number().integer().min(1).max(50).default(1),
  per_page: Joi.number().integer().min(1).max(30).default(20),
  orientation: Joi.string().valid('landscape', 'portrait', 'squarish').optional(),
  color: Joi.string().valid(
    'black_and_white', 'black', 'white', 'yellow', 'orange', 
    'red', 'purple', 'magenta', 'green', 'teal', 'blue'
  ).optional(),
  order_by: Joi.string().valid('latest', 'oldest', 'popular').default('relevant'),
  // Auto-save parameters
  auto_save: Joi.boolean().default(false),
  user_id: Joi.when('auto_save', {
    is: true,
    then: Joi.number().integer().min(1).required().messages({
      'any.required': 'User ID is required when auto_save is enabled'
    }),
    otherwise: Joi.number().integer().min(1).optional()
  }),
  folder_id: Joi.number().integer().min(0).default(0),
  size: Joi.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
  filename_prefix: Joi.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
    'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
  })
});

export const unsplashIndustryValidation = Joi.object({
  industry: Joi.string().valid(
    'technology', 'healthcare', 'finance', 'education', 'retail',
    'manufacturing', 'construction', 'food', 'travel', 'real-estate',
    'automotive', 'fashion', 'fitness', 'agriculture'
  ).required().messages({
    'any.only': 'Industry must be one of: technology, healthcare, finance, education, retail, manufacturing, construction, food, travel, real-estate, automotive, fashion, fitness, agriculture',
    'any.required': 'Industry is required'
  }),
  page: Joi.number().integer().min(1).max(50).default(1),
  per_page: Joi.number().integer().min(1).max(30).default(20),
  // Auto-save parameters
  auto_save: Joi.boolean().default(false),
  user_id: Joi.when('auto_save', {
    is: true,
    then: Joi.number().integer().min(1).required().messages({
      'any.required': 'User ID is required when auto_save is enabled'
    }),
    otherwise: Joi.number().integer().min(1).optional()
  }),
  folder_id: Joi.number().integer().min(0).default(0),
  size: Joi.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
  filename_prefix: Joi.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
    'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
  })
});

export const unsplashProductValidation = Joi.object({
  productType: Joi.string().required().min(1).max(100).messages({
    'string.empty': 'Product type cannot be empty',
    'string.min': 'Product type must be at least 1 character long',
    'string.max': 'Product type cannot exceed 100 characters',
    'any.required': 'Product type is required'
  }),
  page: Joi.number().integer().min(1).max(50).default(1),
  per_page: Joi.number().integer().min(1).max(30).default(20),
  // Auto-save parameters
  auto_save: Joi.boolean().default(false),
  user_id: Joi.when('auto_save', {
    is: true,
    then: Joi.number().integer().min(1).required().messages({
      'any.required': 'User ID is required when auto_save is enabled'
    }),
    otherwise: Joi.number().integer().min(1).optional()
  }),
  folder_id: Joi.number().integer().min(0).default(0),
  size: Joi.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
  filename_prefix: Joi.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
    'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
  })
});

export const unsplashMoodValidation = Joi.object({
  mood: Joi.string().valid(
    'professional', 'casual', 'modern', 'vintage', 'creative',
    'luxury', 'natural', 'energetic', 'calm', 'bright', 'dark'
  ).required().messages({
    'any.only': 'Mood must be one of: professional, casual, modern, vintage, creative, luxury, natural, energetic, calm, bright, dark',
    'any.required': 'Mood is required'
  }),
  page: Joi.number().integer().min(1).max(50).default(1),
  per_page: Joi.number().integer().min(1).max(30).default(20),
  // Auto-save parameters
  auto_save: Joi.boolean().default(false),
  user_id: Joi.when('auto_save', {
    is: true,
    then: Joi.number().integer().min(1).required().messages({
      'any.required': 'User ID is required when auto_save is enabled'
    }),
    otherwise: Joi.number().integer().min(1).optional()
  }),
  folder_id: Joi.number().integer().min(0).default(0),
  size: Joi.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
  filename_prefix: Joi.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
    'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
  })
});

// Middleware function to validate requests
export const validateUnsplashRequest = (schema: Joi.ObjectSchema) => {
  return (req: any, res: any, next: any) => {
    const data = { ...req.params, ...req.query, ...req.body };
    
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
      convert: true
    });

    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errorDetails
      });
    }

    // Merge validated data back to request
    Object.assign(req.params, value);
    Object.assign(req.query, value);
    Object.assign(req.body, value);

    next();
  };
};