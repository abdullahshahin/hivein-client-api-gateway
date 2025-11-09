"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AnnouncementController_1 = __importDefault(require("../controllers/AnnouncementController"));
const validateRequest_1 = require("../middleware/validateRequest");
const AnnouncementValidation_1 = require("../validation/AnnouncementValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/announcements', AnnouncementController_1.default.getAllAnnouncements);
router.get('/announcements/search', AnnouncementController_1.default.searchAnnouncements);
router.get('/announcements/active', AnnouncementController_1.default.getActiveAnnouncements);
router.get('/announcements/:id', AnnouncementController_1.default.getAnnouncementById);
router.post('/announcements', (0, validateRequest_1.validateRequest)(AnnouncementValidation_1.createAnnouncementSchema), AnnouncementController_1.default.createAnnouncement);
router.put('/announcements/:id', (0, validateRequest_1.validateRequest)(AnnouncementValidation_1.updateAnnouncementSchema), AnnouncementController_1.default.updateAnnouncement);
router.delete('/announcements/:id', AnnouncementController_1.default.deleteAnnouncement);
exports.default = router;
