import { Request, Response, NextFunction } from 'express';
import { ApiError } from './errorHandler';

/**
 * Validate request parameters
 * @param schema - Validation schema
 * @param source - Request property to validate (body, params, query)
 */
export const validateRequest = (
  schema: any,
  source: 'body' | 'params' | 'query' = 'body'
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const { error, value } = schema.validate(req[source], {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        const validationErrors = error.details.reduce((acc: any, curr: any) => {
          acc[curr.path[0]] = curr.message;
          return acc;
        }, {});

        throw new ApiError('Validation error', 400, validationErrors);
      }

      // Replace request data with validated data
      req[source] = value;
      next();
    } catch (error) {
      next(error);
    }
  };
};