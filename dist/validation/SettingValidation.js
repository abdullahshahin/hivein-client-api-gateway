"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSettingSchema = exports.createSettingSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createSettingSchema = joi_1.default.object({
    key: joi_1.default.string().max(255).required(),
    value: joi_1.default.string().allow(null, '')
});
exports.updateSettingSchema = joi_1.default.object({
    key: joi_1.default.string().max(255),
    value: joi_1.default.string().allow(null, '')
}).min(1);
