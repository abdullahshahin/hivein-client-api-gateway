"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FOLDER_COLORS = exports.formatFileSize = exports.isDocument = exports.isAudio = exports.isVideo = exports.isImage = exports.FILE_SIZE = exports.MediaMimeType = void 0;
// Common MIME Types
var MediaMimeType;
(function (MediaMimeType) {
    // Images
    MediaMimeType["JPEG"] = "image/jpeg";
    MediaMimeType["PNG"] = "image/png";
    MediaMimeType["GIF"] = "image/gif";
    MediaMimeType["WEBP"] = "image/webp";
    MediaMimeType["SVG"] = "image/svg+xml";
    // Documents
    MediaMimeType["PDF"] = "application/pdf";
    MediaMimeType["DOC"] = "application/msword";
    MediaMimeType["DOCX"] = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    MediaMimeType["XLS"] = "application/vnd.ms-excel";
    MediaMimeType["XLSX"] = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    MediaMimeType["PPT"] = "application/vnd.ms-powerpoint";
    MediaMimeType["PPTX"] = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
    // Text
    MediaMimeType["TXT"] = "text/plain";
    MediaMimeType["CSV"] = "text/csv";
    MediaMimeType["HTML"] = "text/html";
    MediaMimeType["XML"] = "text/xml";
    MediaMimeType["JSON"] = "application/json";
    // Audio
    MediaMimeType["MP3"] = "audio/mpeg";
    MediaMimeType["WAV"] = "audio/wav";
    MediaMimeType["OGG"] = "audio/ogg";
    // Video
    MediaMimeType["MP4"] = "video/mp4";
    MediaMimeType["AVI"] = "video/x-msvideo";
    MediaMimeType["MOV"] = "video/quicktime";
    MediaMimeType["WMV"] = "video/x-ms-wmv";
    // Archives
    MediaMimeType["ZIP"] = "application/zip";
    MediaMimeType["RAR"] = "application/x-rar-compressed";
    MediaMimeType["TAR"] = "application/x-tar";
    MediaMimeType["SEVEN_ZIP"] = "application/x-7z-compressed";
})(MediaMimeType || (exports.MediaMimeType = MediaMimeType = {}));
// File size utilities
exports.FILE_SIZE = {
    KB: 1024,
    MB: 1024 * 1024,
    GB: 1024 * 1024 * 1024,
    TB: 1024 * 1024 * 1024 * 1024
};
// Utility functions for type checking
const isImage = (mimeType) => {
    return mimeType.startsWith('image/');
};
exports.isImage = isImage;
const isVideo = (mimeType) => {
    return mimeType.startsWith('video/');
};
exports.isVideo = isVideo;
const isAudio = (mimeType) => {
    return mimeType.startsWith('audio/');
};
exports.isAudio = isAudio;
const isDocument = (mimeType) => {
    const documentTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument',
        'text/'
    ];
    return documentTypes.some(type => mimeType.includes(type));
};
exports.isDocument = isDocument;
const formatFileSize = (bytes) => {
    if (bytes === 0)
        return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
exports.formatFileSize = formatFileSize;
// Media folder colors
exports.FOLDER_COLORS = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#96CEB4', // Green
    '#FECA57', // Yellow
    '#FF9FF3', // Pink
    '#54A0FF', // Light Blue
    '#5F27CD', // Purple
    '#00D2D3', // Cyan
    '#FF9F43', // Orange
    '#10AC84', // Emerald
    '#3742FA' // Indigo
];
