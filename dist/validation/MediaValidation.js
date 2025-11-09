"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_FILES_PER_REQUEST = exports.MAX_FILE_SIZE = exports.ALLOWED_EXTENSIONS = exports.ALLOWED_MIME_TYPES = exports.mediaSettingFilterSchema = exports.mediaFolderFilterSchema = exports.mediaFileFilterSchema = exports.paginationSchema = exports.searchQuerySchema = exports.bulkUpdateMediaSettingSchema = exports.updateMediaSettingSchema = exports.createMediaSettingSchema = exports.updateMediaFolderSchema = exports.createMediaFolderSchema = exports.uploadFileFieldsSchema = exports.fileInfoUrlSchema = exports.uploadFromUrlSchema = exports.updateMediaFileSchema = exports.createMediaFileSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// MediaFile validation schemas
exports.createMediaFileSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive().required(),
    name: joi_1.default.string().max(255).required(),
    alt: joi_1.default.string().max(255).allow(null, ''),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    mime_type: joi_1.default.string().max(120).required(),
    size: joi_1.default.number().integer().positive().required(),
    url: joi_1.default.string().max(255).uri().required(),
    options: joi_1.default.string().allow(null, '')
});
exports.updateMediaFileSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive(),
    name: joi_1.default.string().max(255),
    alt: joi_1.default.string().max(255).allow(null, ''),
    folder_id: joi_1.default.number().integer().min(0),
    mime_type: joi_1.default.string().max(120),
    size: joi_1.default.number().integer().positive(),
    url: joi_1.default.string().max(255).uri(),
    options: joi_1.default.string().allow(null, '')
}).min(1);
// File upload from URL validation
exports.uploadFromUrlSchema = joi_1.default.object({
    file_url: joi_1.default.string().uri().required(),
    user_id: joi_1.default.number().integer().positive().required(),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    alt: joi_1.default.string().max(255).allow(null, ''),
    custom_filename: joi_1.default.string().max(255).allow(null, ''),
    options: joi_1.default.string().allow(null, '')
});
// File info from URL validation
exports.fileInfoUrlSchema = joi_1.default.object({
    file_url: joi_1.default.string().uri().required()
});
// File upload multipart validation (for body fields)
exports.uploadFileFieldsSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive().required(),
    folder_id: joi_1.default.number().integer().min(0).default(0),
    alt: joi_1.default.string().max(255).allow(null, ''),
    options: joi_1.default.string().allow(null, '')
});
// MediaFolder validation schemas
exports.createMediaFolderSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive().required(),
    name: joi_1.default.string().max(255).allow(null, ''),
    color: joi_1.default.string().max(250).allow(null, ''),
    slug: joi_1.default.string().max(255).allow(null, ''),
    parent_id: joi_1.default.number().integer().min(0).default(0)
});
exports.updateMediaFolderSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive(),
    name: joi_1.default.string().max(255).allow(null, ''),
    color: joi_1.default.string().max(250).allow(null, ''),
    slug: joi_1.default.string().max(255).allow(null, ''),
    parent_id: joi_1.default.number().integer().min(0)
}).min(1);
// MediaSetting validation schemas
exports.createMediaSettingSchema = joi_1.default.object({
    key: joi_1.default.string().max(120).required(),
    value: joi_1.default.string().allow(null, ''),
    media_id: joi_1.default.number().integer().positive().allow(null),
    user_id: joi_1.default.number().integer().positive().allow(null)
});
exports.updateMediaSettingSchema = joi_1.default.object({
    key: joi_1.default.string().max(120),
    value: joi_1.default.string().allow(null, ''),
    media_id: joi_1.default.number().integer().positive().allow(null),
    user_id: joi_1.default.number().integer().positive().allow(null)
}).min(1);
// Bulk operations validation
exports.bulkUpdateMediaSettingSchema = joi_1.default.object({
    key: joi_1.default.string().max(120).required(),
    value: joi_1.default.string().allow(null, '').required(),
    media_id: joi_1.default.number().integer().positive().allow(null),
    user_id: joi_1.default.number().integer().positive().allow(null)
});
// Search validation
exports.searchQuerySchema = joi_1.default.object({
    q: joi_1.default.string().min(1).max(255).required()
});
// Pagination validation
exports.paginationSchema = joi_1.default.object({
    page: joi_1.default.number().integer().positive().default(1),
    limit: joi_1.default.number().integer().positive().max(100).default(20)
});
// Filter validation
exports.mediaFileFilterSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive(),
    folder_id: joi_1.default.number().integer().min(0),
    mime_type: joi_1.default.string().max(120)
});
exports.mediaFolderFilterSchema = joi_1.default.object({
    user_id: joi_1.default.number().integer().positive(),
    parent_id: joi_1.default.number().integer().min(0)
});
exports.mediaSettingFilterSchema = joi_1.default.object({
    media_id: joi_1.default.number().integer().positive(),
    user_id: joi_1.default.number().integer().positive(),
    key: joi_1.default.string().max(120)
});
// File size and type validation constants
exports.ALLOWED_MIME_TYPES = [
    // Images
    'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
    // Documents
    'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    // Text
    'text/plain', 'text/csv', 'application/json', 'text/html', 'text/xml',
    // Audio
    'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp4',
    // Video
    'video/mp4', 'video/avi', 'video/mov', 'video/wmv', 'video/webm',
    // Archives
    'application/zip', 'application/x-rar-compressed', 'application/x-tar', 'application/x-7z-compressed'
];
exports.ALLOWED_EXTENSIONS = [
    '.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg',
    '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
    '.txt', '.csv', '.json', '.html', '.xml',
    '.mp3', '.wav', '.ogg', '.m4a',
    '.mp4', '.avi', '.mov', '.wmv', '.webm',
    '.zip', '.rar', '.tar', '.7z'
];
exports.MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
exports.MAX_FILES_PER_REQUEST = 10;
