"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TeamController_1 = __importDefault(require("../controllers/TeamController"));
const validateRequest_1 = require("../middleware/validateRequest");
const TeamValidation_1 = require("../validation/TeamValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/teams', TeamController_1.default.getAllTeamMembers);
router.get('/teams/search', TeamController_1.default.searchTeamMembers);
router.get('/teams/published', TeamController_1.default.getPublishedTeamMembers);
router.get('/teams/:id', TeamController_1.default.getTeamMemberById);
router.post('/teams', (0, validateRequest_1.validateRequest)(TeamValidation_1.createTeamSchema), TeamController_1.default.createTeamMember);
router.put('/teams/:id', (0, validateRequest_1.validateRequest)(TeamValidation_1.updateTeamSchema), TeamController_1.default.updateTeamMember);
router.delete('/teams/:id', TeamController_1.default.deleteTeamMember);
exports.default = router;
