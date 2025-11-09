import Joi from 'joi';

// MediaFile validation schemas
export const createMediaFileSchema = Joi.object({
  user_id: Joi.number().integer().positive().required(),
  name: Joi.string().max(255).required(),
  alt: Joi.string().max(255).allow(null, ''),
  folder_id: Joi.number().integer().min(0).default(0),
  mime_type: Joi.string().max(120).required(),
  size: Joi.number().integer().positive().required(),
  url: Joi.string().max(255).uri().required(),
  options: Joi.string().allow(null, '')
});

export const updateMediaFileSchema = Joi.object({
  user_id: Joi.number().integer().positive(),
  name: Joi.string().max(255),
  alt: Joi.string().max(255).allow(null, ''),
  folder_id: Joi.number().integer().min(0),
  mime_type: Joi.string().max(120),
  size: Joi.number().integer().positive(),
  url: Joi.string().max(255).uri(),
  options: Joi.string().allow(null, '')
}).min(1);

// File upload from URL validation
export const uploadFromUrlSchema = Joi.object({
  file_url: Joi.string().uri().required(),
  user_id: Joi.number().integer().positive().required(),
  folder_id: Joi.number().integer().min(0).default(0),
  alt: Joi.string().max(255).allow(null, ''),
  custom_filename: Joi.string().max(255).allow(null, ''),
  options: Joi.string().allow(null, '')
});

// File info from URL validation
export const fileInfoUrlSchema = Joi.object({
  file_url: Joi.string().uri().required()
});

// File upload multipart validation (for body fields)
export const uploadFileFieldsSchema = Joi.object({
  user_id: Joi.number().integer().positive().required(),
  folder_id: Joi.number().integer().min(0).default(0),
  alt: Joi.string().max(255).allow(null, ''),
  options: Joi.string().allow(null, '')
});

// MediaFolder validation schemas
export const createMediaFolderSchema = Joi.object({
  user_id: Joi.number().integer().positive().required(),
  name: Joi.string().max(255).allow(null, ''),
  color: Joi.string().max(250).allow(null, ''),
  slug: Joi.string().max(255).allow(null, ''),
  parent_id: Joi.number().integer().min(0).default(0)
});

export const updateMediaFolderSchema = Joi.object({
  user_id: Joi.number().integer().positive(),
  name: Joi.string().max(255).allow(null, ''),
  color: Joi.string().max(250).allow(null, ''),
  slug: Joi.string().max(255).allow(null, ''),
  parent_id: Joi.number().integer().min(0)
}).min(1);

// MediaSetting validation schemas
export const createMediaSettingSchema = Joi.object({
  key: Joi.string().max(120).required(),
  value: Joi.string().allow(null, ''),
  media_id: Joi.number().integer().positive().allow(null),
  user_id: Joi.number().integer().positive().allow(null)
});

export const updateMediaSettingSchema = Joi.object({
  key: Joi.string().max(120),
  value: Joi.string().allow(null, ''),
  media_id: Joi.number().integer().positive().allow(null),
  user_id: Joi.number().integer().positive().allow(null)
}).min(1);

// Bulk operations validation
export const bulkUpdateMediaSettingSchema = Joi.object({
  key: Joi.string().max(120).required(),
  value: Joi.string().allow(null, '').required(),
  media_id: Joi.number().integer().positive().allow(null),
  user_id: Joi.number().integer().positive().allow(null)
});

// Search validation
export const searchQuerySchema = Joi.object({
  q: Joi.string().min(1).max(255).required()
});

// Pagination validation
export const paginationSchema = Joi.object({
  page: Joi.number().integer().positive().default(1),
  limit: Joi.number().integer().positive().max(100).default(20)
});

// Filter validation
export const mediaFileFilterSchema = Joi.object({
  user_id: Joi.number().integer().positive(),
  folder_id: Joi.number().integer().min(0),
  mime_type: Joi.string().max(120)
});

export const mediaFolderFilterSchema = Joi.object({
  user_id: Joi.number().integer().positive(),
  parent_id: Joi.number().integer().min(0)
});

export const mediaSettingFilterSchema = Joi.object({
  media_id: Joi.number().integer().positive(),
  user_id: Joi.number().integer().positive(),
  key: Joi.string().max(120)
});

// File size and type validation constants
export const ALLOWED_MIME_TYPES = [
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

export const ALLOWED_EXTENSIONS = [
  '.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg',
  '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
  '.txt', '.csv', '.json', '.html', '.xml',
  '.mp3', '.wav', '.ogg', '.m4a',
  '.mp4', '.avi', '.mov', '.wmv', '.webm',
  '.zip', '.rar', '.tar', '.7z'
];

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_FILES_PER_REQUEST = 10;