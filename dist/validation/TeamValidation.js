"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTeamSchema = exports.createTeamSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a team member
exports.createTeamSchema = joi_1.default.object({
    name: joi_1.default.string().max(191).required(),
    photo: joi_1.default.string().max(191).allow(null),
    title: joi_1.default.string().max(191).allow(null),
    location: joi_1.default.string().max(191).allow(null),
    socials: joi_1.default.string().max(191).allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending').default('published'),
    content: joi_1.default.string().allow(null),
    phone: joi_1.default.string().max(15).allow(null),
    email: joi_1.default.string().email().max(255).allow(null),
    address: joi_1.default.string().max(255).allow(null),
    website: joi_1.default.string().uri().max(255).allow(null),
    description: joi_1.default.string().max(400).allow(null)
});
// Schema for updating a team member
exports.updateTeamSchema = joi_1.default.object({
    name: joi_1.default.string().max(191),
    photo: joi_1.default.string().max(191).allow(null),
    title: joi_1.default.string().max(191).allow(null),
    location: joi_1.default.string().max(191).allow(null),
    socials: joi_1.default.string().max(191).allow(null),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending'),
    content: joi_1.default.string().allow(null),
    phone: joi_1.default.string().max(15).allow(null),
    email: joi_1.default.string().email().max(255).allow(null),
    address: joi_1.default.string().max(255).allow(null),
    website: joi_1.default.string().uri().max(255).allow(null),
    description: joi_1.default.string().max(400).allow(null)
}).min(1); // At least one field must be provided
