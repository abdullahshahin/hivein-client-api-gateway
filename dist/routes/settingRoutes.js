"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SettingController_1 = __importDefault(require("../controllers/SettingController"));
const validateRequest_1 = require("../middleware/validateRequest");
const SettingValidation_1 = require("../validation/SettingValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/settings', SettingController_1.default.getAllSettings);
router.get('/settings/search', SettingController_1.default.searchSettings);
router.get('/settings/:id', SettingController_1.default.getSettingById);
router.post('/settings', (0, validateRequest_1.validateRequest)(SettingValidation_1.createSettingSchema), SettingController_1.default.createSetting);
router.put('/settings/:id', (0, validateRequest_1.validateRequest)(SettingValidation_1.updateSettingSchema), SettingController_1.default.updateSetting);
router.delete('/settings/:id', SettingController_1.default.deleteSetting);
// Additional operations
router.get('/settings/key/:key', SettingController_1.default.getSettingByKey);
exports.default = router;
