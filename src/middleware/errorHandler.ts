import { Request, Response, NextFunction } from 'express';
import { ErrorResponse } from '../types';

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  statusCode: number;
  errors?: any;

  constructor(message: string, statusCode: number = 500, errors?: any) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    
    // Properly capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Global error handling middleware
 */
export const errorHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err);
  
  // Default error response
  const errorResponse: ErrorResponse = {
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
  } else {
    // For regular errors, include the message in development mode
    if (process.env.NODE_ENV === 'development') {
      errorResponse.message = err.message;
      // @ts-ignore
      errorResponse.stack = err.stack;
    }
    
    res.status(500).json(errorResponse);
  }
};

/**
 * Catch async errors
 */
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Not found handler
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    status: 'error',
    message: `Route not found: ${req.originalUrl}`
  });
};