"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUnsplashRequest = exports.unsplashMoodValidation = exports.unsplashProductValidation = exports.unsplashIndustryValidation = exports.unsplashSearchValidation = void 0;
const joi_1 = __importDefault(require("joi"));
exports.unsplashSearchValidation = joi_1.default.object({
    q: joi_1.default.string().required().min(1).max(200).messages({
        'string.empty': 'Search query cannot be empty',
        'string.min': 'Search query must be at least 1 character long',
        'string.max': 'Search query cannot exceed 200 characters',
        'any.required': 'Search query is required'
    }),
    page: joi_1.default.number().integer().min(1).max(50).default(1),
    per_page: joi_1.default.number().integer().min(1).max(30).default(20),
    orientation: joi_1.default.string().valid('landscape', 'portrait', 'squarish').optional(),
    color: joi_1.default.string().valid('black_and_white', 'black', 'white', 'yellow', 'orange', 'red', 'purple', 'magenta', 'green', 'teal', 'blue').optional(),
    order_by: joi_1.default.string().valid('latest', 'oldest', 'popular').default('relevant'),
    // Auto-save parameters
    auto_save: joi_1.default.boolean().default(false),
    user_id: joi_1.default.when('auto_save', {
        is: true,
        then: joi_1.default.number().integer().min(1).required().messages({
            'any.required': 'User ID is required when auto_save is enabled'
        }),
        otherwise: joi_1.default.number().integer().min(1).optional()
    }),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    size: joi_1.default.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
    filename_prefix: joi_1.default.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
        'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
    })
});
exports.unsplashIndustryValidation = joi_1.default.object({
    industry: joi_1.default.string().valid('technology', 'healthcare', 'finance', 'education', 'retail', 'manufacturing', 'construction', 'food', 'travel', 'real-estate', 'automotive', 'fashion', 'fitness', 'agriculture').required().messages({
        'any.only': 'Industry must be one of: technology, healthcare, finance, education, retail, manufacturing, construction, food, travel, real-estate, automotive, fashion, fitness, agriculture',
        'any.required': 'Industry is required'
    }),
    page: joi_1.default.number().integer().min(1).max(50).default(1),
    per_page: joi_1.default.number().integer().min(1).max(30).default(20),
    // Auto-save parameters
    auto_save: joi_1.default.boolean().default(false),
    user_id: joi_1.default.when('auto_save', {
        is: true,
        then: joi_1.default.number().integer().min(1).required().messages({
            'any.required': 'User ID is required when auto_save is enabled'
        }),
        otherwise: joi_1.default.number().integer().min(1).optional()
    }),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    size: joi_1.default.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
    filename_prefix: joi_1.default.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
        'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
    })
});
exports.unsplashProductValidation = joi_1.default.object({
    productType: joi_1.default.string().required().min(1).max(100).messages({
        'string.empty': 'Product type cannot be empty',
        'string.min': 'Product type must be at least 1 character long',
        'string.max': 'Product type cannot exceed 100 characters',
        'any.required': 'Product type is required'
    }),
    page: joi_1.default.number().integer().min(1).max(50).default(1),
    per_page: joi_1.default.number().integer().min(1).max(30).default(20),
    // Auto-save parameters
    auto_save: joi_1.default.boolean().default(false),
    user_id: joi_1.default.when('auto_save', {
        is: true,
        then: joi_1.default.number().integer().min(1).required().messages({
            'any.required': 'User ID is required when auto_save is enabled'
        }),
        otherwise: joi_1.default.number().integer().min(1).optional()
    }),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    size: joi_1.default.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
    filename_prefix: joi_1.default.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
        'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
    })
});
exports.unsplashMoodValidation = joi_1.default.object({
    mood: joi_1.default.string().valid('professional', 'casual', 'modern', 'vintage', 'creative', 'luxury', 'natural', 'energetic', 'calm', 'bright', 'dark').required().messages({
        'any.only': 'Mood must be one of: professional, casual, modern, vintage, creative, luxury, natural, energetic, calm, bright, dark',
        'any.required': 'Mood is required'
    }),
    page: joi_1.default.number().integer().min(1).max(50).default(1),
    per_page: joi_1.default.number().integer().min(1).max(30).default(20),
    // Auto-save parameters
    auto_save: joi_1.default.boolean().default(false),
    user_id: joi_1.default.when('auto_save', {
        is: true,
        then: joi_1.default.number().integer().min(1).required().messages({
            'any.required': 'User ID is required when auto_save is enabled'
        }),
        otherwise: joi_1.default.number().integer().min(1).optional()
    }),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    size: joi_1.default.string().valid('raw', 'full', 'regular', 'small', 'thumb').default('regular'),
    filename_prefix: joi_1.default.string().max(50).pattern(/^[a-zA-Z0-9_-]+$/).optional().messages({
        'string.pattern.base': 'Filename prefix can only contain letters, numbers, hyphens, and underscores'
    })
});
// Middleware function to validate requests
const validateUnsplashRequest = (schema) => {
    return (req, res, next) => {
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
exports.validateUnsplashRequest = validateUnsplashRequest;
