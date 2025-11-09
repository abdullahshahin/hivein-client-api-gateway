"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const MediaSettingController_1 = __importDefault(require("../controllers/MediaSettingController"));
const validateRequest_1 = require("../middleware/validateRequest");
const MediaValidation_1 = require("../validation/MediaValidation");
const router = express_1.default.Router();
// Get all media settings with optional filtering and pagination
router.get('/media/settings', MediaSettingController_1.default.getAllSettings);
// Search media settings
router.get('/media/settings/search', (0, validateRequest_1.validateRequest)(MediaValidation_1.searchQuerySchema, 'query'), MediaSettingController_1.default.searchSettings);
// Get media settings by media ID
router.get('/media/settings/media/:mediaId', MediaSettingController_1.default.getSettingsByMedia);
// Get media settings by user ID
router.get('/media/settings/user/:userId', MediaSettingController_1.default.getSettingsByUser);
// Get media setting by key
router.get('/media/settings/key/:key', MediaSettingController_1.default.getSettingByKey);
// Update or create media setting by key
router.put('/media/settings/key/:key', (0, validateRequest_1.validateRequest)(MediaValidation_1.bulkUpdateMediaSettingSchema), MediaSettingController_1.default.updateSettingByKey);
// Delete media setting by key
router.delete('/media/settings/key/:key', MediaSettingController_1.default.deleteSettingByKey);
// Get media setting by ID
router.get('/media/settings/:id', MediaSettingController_1.default.getSettingById);
// Create new media setting
router.post('/media/settings', (0, validateRequest_1.validateRequest)(MediaValidation_1.createMediaSettingSchema), MediaSettingController_1.default.createSetting);
// Update media setting
router.put('/media/settings/:id', (0, validateRequest_1.validateRequest)(MediaValidation_1.updateMediaSettingSchema), MediaSettingController_1.default.updateSetting);
// Delete media setting
router.delete('/media/settings/:id', MediaSettingController_1.default.deleteSetting);
exports.default = router;
