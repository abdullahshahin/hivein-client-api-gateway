"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CurrencyController_1 = __importDefault(require("../controllers/CurrencyController"));
const validateRequest_1 = require("../middleware/validateRequest");
const CurrencyValidation_1 = require("../validation/CurrencyValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/currencies', CurrencyController_1.default.getAllCurrencies);
router.get('/currencies/default', CurrencyController_1.default.getDefaultCurrency);
router.get('/currencies/:id', CurrencyController_1.default.getCurrencyById);
router.post('/currencies', (0, validateRequest_1.validateRequest)(CurrencyValidation_1.createCurrencySchema), CurrencyController_1.default.createCurrency);
router.put('/currencies/:id', (0, validateRequest_1.validateRequest)(CurrencyValidation_1.updateCurrencySchema), CurrencyController_1.default.updateCurrency);
router.delete('/currencies/:id', CurrencyController_1.default.deleteCurrency);
// Additional operations
router.put('/currencies/:id/set-default', CurrencyController_1.default.setDefaultCurrency);
router.put('/currencies/exchange-rates', (0, validateRequest_1.validateRequest)(CurrencyValidation_1.updateExchangeRatesSchema), CurrencyController_1.default.updateExchangeRates);
exports.default = router;
