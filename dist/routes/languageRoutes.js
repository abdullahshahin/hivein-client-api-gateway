"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const LanguageController_1 = __importDefault(require("../controllers/LanguageController"));
const validateRequest_1 = require("../middleware/validateRequest");
const LanguageValidation_1 = require("../validation/LanguageValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/languages', LanguageController_1.default.getAllLanguages);
router.get('/languages/:id', LanguageController_1.default.getLanguageById);
router.post('/languages', (0, validateRequest_1.validateRequest)(LanguageValidation_1.createLanguageSchema), LanguageController_1.default.createLanguage);
router.put('/languages/:id', (0, validateRequest_1.validateRequest)(LanguageValidation_1.updateLanguageSchema), LanguageController_1.default.updateLanguage);
router.delete('/languages/:id', LanguageController_1.default.deleteLanguage);
// Additional operations
router.get('/languages/default', LanguageController_1.default.getDefaultLanguage);
router.get('/languages/locale/:locale', LanguageController_1.default.getLanguageByLocale);
router.put('/languages/:id/set-default', LanguageController_1.default.setDefaultLanguage);
exports.default = router;
