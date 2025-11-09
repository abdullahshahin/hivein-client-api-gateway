import { Router } from 'express';
import CurrencyController from '../controllers/CurrencyController';
import { validateRequest } from '../middleware/validateRequest';
import { createCurrencySchema, updateCurrencySchema, updateExchangeRatesSchema } from '../validation/CurrencyValidation';

const router = Router();

// Basic CRUD operations
router.get('/currencies', CurrencyController.getAllCurrencies);
router.get('/currencies/default', CurrencyController.getDefaultCurrency);
router.get('/currencies/:id', CurrencyController.getCurrencyById);
router.post('/currencies', validateRequest(createCurrencySchema), CurrencyController.createCurrency);
router.put('/currencies/:id', validateRequest(updateCurrencySchema), CurrencyController.updateCurrency);
router.delete('/currencies/:id', CurrencyController.deleteCurrency);

// Additional operations
router.put('/currencies/:id/set-default', CurrencyController.setDefaultCurrency);
router.put('/currencies/exchange-rates', validateRequest(updateExchangeRatesSchema), CurrencyController.updateExchangeRates);

export default router;