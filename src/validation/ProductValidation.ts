import Joi from 'joi';

// Schema for creating a product
export const createProductSchema = Joi.object({
  name: Joi.string().max(191).required(),
  description: Joi.string().allow('').allow(null),
  content: Joi.string().allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending').default('published'),
  images: Joi.string().allow('').allow(null),
  sku: Joi.string().max(191).allow('').allow(null),
  order: Joi.number().integer().min(0).default(0),
  quantity: Joi.number().integer().min(0).allow(null),
  allow_checkout_when_out_of_stock: Joi.number().integer().min(0).max(1).default(0),
  with_storehouse_management: Joi.number().integer().min(0).max(1).default(0),
  is_featured: Joi.number().integer().min(0).max(1).default(0),
  brand_id: Joi.number().integer().positive().allow(null),
  is_variation: Joi.number().integer().min(0).max(1).default(0),
  sale_type: Joi.number().integer().min(0).default(0),
  price: Joi.number().min(0).allow(null),
  sale_price: Joi.number().min(0).allow(null),
  start_date: Joi.date().allow(null),
  end_date: Joi.date().allow(null),
  length: Joi.number().min(0).allow(null),
  wide: Joi.number().min(0).allow(null),
  height: Joi.number().min(0).allow(null),
  weight: Joi.number().min(0).allow(null),
  tax_id: Joi.number().integer().positive().allow(null),
  views: Joi.number().integer().min(0).default(0),
  stock_status: Joi.string().valid('in_stock', 'out_of_stock', 'on_backorder').default('in_stock'),
  created_by_id: Joi.number().integer().min(0).default(0),
  created_by_type: Joi.string().max(255).default('Botble\\ACL\\Models\\User'),
  image: Joi.string().max(255).allow('').allow(null),
  product_type: Joi.string().valid('physical', 'digital').default('physical'),
  barcode: Joi.string().max(50).allow('').allow(null),
  cost_per_item: Joi.number().min(0).allow(null),
  generate_license_code: Joi.number().integer().min(0).max(1).default(0)
});

// Schema for updating a product
export const updateProductSchema = Joi.object({
  name: Joi.string().max(191),
  description: Joi.string().allow('').allow(null),
  content: Joi.string().allow('').allow(null),
  status: Joi.string().valid('published', 'draft', 'pending'),
  images: Joi.string().allow('').allow(null),
  sku: Joi.string().max(191).allow('').allow(null),
  order: Joi.number().integer().min(0),
  quantity: Joi.number().integer().min(0).allow(null),
  allow_checkout_when_out_of_stock: Joi.number().integer().min(0).max(1),
  with_storehouse_management: Joi.number().integer().min(0).max(1),
  is_featured: Joi.number().integer().min(0).max(1),
  brand_id: Joi.number().integer().positive().allow(null),
  is_variation: Joi.number().integer().min(0).max(1),
  sale_type: Joi.number().integer().min(0),
  price: Joi.number().min(0).allow(null),
  sale_price: Joi.number().min(0).allow(null),
  start_date: Joi.date().allow(null),
  end_date: Joi.date().allow(null),
  length: Joi.number().min(0).allow(null),
  wide: Joi.number().min(0).allow(null),
  height: Joi.number().min(0).allow(null),
  weight: Joi.number().min(0).allow(null),
  tax_id: Joi.number().integer().positive().allow(null),
  views: Joi.number().integer().min(0),
  stock_status: Joi.string().valid('in_stock', 'out_of_stock', 'on_backorder'),
  created_by_id: Joi.number().integer().min(0),
  created_by_type: Joi.string().max(255),
  image: Joi.string().max(255).allow('').allow(null),
  product_type: Joi.string().valid('physical', 'digital'),
  barcode: Joi.string().max(50).allow('').allow(null),
  cost_per_item: Joi.number().min(0).allow(null),
  generate_license_code: Joi.number().integer().min(0).max(1)
}).min(1); // At least one field must be provided

// Schema for updating product categories
export const updateCategoriesSchema = Joi.object({
  category_ids: Joi.array().items(Joi.number().integer().positive()).required()
});

// Schema for updating product collections
export const updateCollectionsSchema = Joi.object({
  collection_ids: Joi.array().items(Joi.number().integer().positive()).required()
});

// Schema for updating product stock
export const updateStockSchema = Joi.object({
  quantity: Joi.number().integer().min(0).required(),
  stock_status: Joi.string().valid('in_stock', 'out_of_stock', 'on_backorder')
});

// Schema for updating product labels
export const updateLabelsSchema = Joi.object({
  label_ids: Joi.array().items(Joi.number().integer().positive()).required()
});

// Schema for updating product tags
export const updateTagsSchema = Joi.object({
  tag_ids: Joi.array().items(Joi.number().integer().positive()).required()
});