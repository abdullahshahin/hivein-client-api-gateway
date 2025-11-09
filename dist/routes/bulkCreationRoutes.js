"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const BulkCreationController_1 = __importDefault(require("../controllers/BulkCreationController"));
const validateRequest_1 = require("../middleware/validateRequest");
const BulkCreationValidation_1 = require("../validation/BulkCreationValidation");
const router = (0, express_1.Router)();
// Bulk creation route
router.post('/bulk-create', (0, validateRequest_1.validateRequest)(BulkCreationValidation_1.bulkCreationSchema), BulkCreationController_1.default.createBulk);
exports.default = router;
