"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAnnouncementSchema = exports.createAnnouncementSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating an announcement
exports.createAnnouncementSchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    content: joi_1.default.string().required(),
    has_action: joi_1.default.boolean().default(false),
    action_label: joi_1.default.string().max(60).allow(null).when('has_action', {
        is: true,
        then: joi_1.default.required(),
        otherwise: joi_1.default.optional()
    }),
    action_url: joi_1.default.string().max(400).allow(null),
    action_open_new_tab: joi_1.default.boolean().default(false),
    dismissible: joi_1.default.boolean().default(false),
    start_date: joi_1.default.date().allow(null),
    end_date: joi_1.default.date().allow(null).when('start_date', {
        is: joi_1.default.exist(),
        then: joi_1.default.date().min(joi_1.default.ref('start_date')),
        otherwise: joi_1.default.optional()
    }),
    is_active: joi_1.default.boolean().default(true)
});
// Schema for updating an announcement
exports.updateAnnouncementSchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    content: joi_1.default.string(),
    has_action: joi_1.default.boolean(),
    action_label: joi_1.default.string().max(60).allow(null),
    action_url: joi_1.default.string().max(400).allow(null),
    action_open_new_tab: joi_1.default.boolean(),
    dismissible: joi_1.default.boolean(),
    start_date: joi_1.default.date().allow(null),
    end_date: joi_1.default.date().allow(null),
    is_active: joi_1.default.boolean()
}).min(1); // At least one field must be provided
