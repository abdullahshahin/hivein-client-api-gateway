import Joi from 'joi';

// Schema for creating a cross-sale relation
export const createCrossSaleSchema = Joi.object({
  from_product_id: Joi.number().integer().positive().required(),
  to_product_id: Joi.number().integer().positive().required(),
  is_variant: Joi.number().integer().min(0).max(1).default(0),
  price: Joi.number().min(0).default(0.00),
  price_type: Joi.string().valid('fixed', 'percent').default('fixed'),
  apply_to_all_variations: Joi.number().integer().min(0).max(1).default(1)
});

// Schema for updating a cross-sale relation
export const updateCrossSaleSchema = Joi.object({
  is_variant: Joi.number().integer().min(0).max(1),
  price: Joi.number().min(0),
  price_type: Joi.string().valid('fixed', 'percent'),
  apply_to_all_variations: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided

// Schema for bulk updating product cross-sales
export const updateProductCrossSalesSchema = Joi.object({
  relations: Joi.array().items(
    Joi.object({
      to_product_id: Joi.number().integer().positive().required(),
      is_variant: Joi.number().integer().min(0).max(1).default(0),
      price: Joi.number().min(0).default(0.00),
      price_type: Joi.string().valid('fixed', 'percent').default('fixed'),
      apply_to_all_variations: Joi.number().integer().min(0).max(1).default(1)
    })
  ).required()
});