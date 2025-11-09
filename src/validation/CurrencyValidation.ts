import Joi from 'joi';

// Schema for creating a currency
export const createCurrencySchema = Joi.object({
  title: Joi.string().max(191).required(),
  symbol: Joi.string().max(10).required(),
  is_prefix_symbol: Joi.number().integer().valid(0, 1).default(0),
  decimals: Joi.number().integer().min(0).max(8).default(0),
  order: Joi.number().integer().min(0).default(0),
  is_default: Joi.boolean().default(false),
  exchange_rate: Joi.number().positive().default(1)
});

// Schema for updating a currency
export const updateCurrencySchema = Joi.object({
  title: Joi.string().max(191),
  symbol: Joi.string().max(10),
  is_prefix_symbol: Joi.number().integer().valid(0, 1),
  decimals: Joi.number().integer().min(0).max(8),
  order: Joi.number().integer().min(0),
  is_default: Joi.boolean(),
  exchange_rate: Joi.number().positive()
}).min(1); // At least one field must be provided

// Schema for updating exchange rates
export const updateExchangeRatesSchema = Joi.object({
  rates: Joi.object().pattern(
    Joi.string(), // currency ID as string
    Joi.number().positive() // exchange rate
  ).required()
});