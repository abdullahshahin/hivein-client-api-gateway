"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = void 0;
const errorHandler_1 = require("./errorHandler");
/**
 * Validate request parameters
 * @param schema - Validation schema
 * @param source - Request property to validate (body, params, query)
 */
const validateRequest = (schema, source = 'body') => {
    return (req, res, next) => {
        try {
            const { error, value } = schema.validate(req[source], {
                abortEarly: false,
                stripUnknown: true
            });
            if (error) {
                const validationErrors = error.details.reduce((acc, curr) => {
                    acc[curr.path[0]] = curr.message;
                    return acc;
                }, {});
                throw new errorHandler_1.ApiError('Validation error', 400, validationErrors);
            }
            // Replace request data with validated data
            req[source] = value;
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.validateRequest = validateRequest;
