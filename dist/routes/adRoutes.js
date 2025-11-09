"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AdController_1 = __importDefault(require("../controllers/AdController"));
const validateRequest_1 = require("../middleware/validateRequest");
const AdValidation_1 = require("../validation/AdValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/ads', AdController_1.default.getAllAds);
router.get('/ads/search', AdController_1.default.searchAds);
router.get('/ads/:id', AdController_1.default.getAdById);
router.post('/ads', (0, validateRequest_1.validateRequest)(AdValidation_1.createAdSchema), AdController_1.default.createAd);
router.put('/ads/:id', (0, validateRequest_1.validateRequest)(AdValidation_1.updateAdSchema), AdController_1.default.updateAd);
router.delete('/ads/:id', AdController_1.default.deleteAd);
// Additional operations
router.get('/ads/key/:key', AdController_1.default.getAdByKey);
router.post('/ads/:id/click', AdController_1.default.incrementClick);
exports.default = router;
