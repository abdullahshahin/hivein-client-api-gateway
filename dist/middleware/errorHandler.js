"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = exports.asyncHandler = exports.errorHandler = exports.ApiError = void 0;
/**
 * Custom error class for API errors
 */
class ApiError extends Error {
    constructor(message, statusCode = 500, errors) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
        // Properly capture stack trace
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.ApiError = ApiError;
/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    // Default error response
    const errorResponse = {
        status: 'error',
        message: 'Internal server error',
    };
    // If it's an ApiError, use its properties
    if (err instanceof ApiError) {
        errorResponse.message = err.message;
        if (err.errors) {
            errorResponse.errors = err.errors;
        }
        res.status(err.statusCode).json(errorResponse);
    }
    else {
        // For regular errors, include the message in development mode
        if (process.env.NODE_ENV === 'development') {
            errorResponse.message = err.message;
            // @ts-ignore
            errorResponse.stack = err.stack;
        }
        res.status(500).json(errorResponse);
    }
};
exports.errorHandler = errorHandler;
/**
 * Catch async errors
 */
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.asyncHandler = asyncHandler;
/**
 * Not found handler
 */
const notFoundHandler = (req, res) => {
    res.status(404).json({
        status: 'error',
        message: `Route not found: ${req.originalUrl}`
    });
};
exports.notFoundHandler = notFoundHandler;
