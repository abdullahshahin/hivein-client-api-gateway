"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = __importDefault(require("crypto"));
const stream_1 = require("stream");
const util_1 = require("util");
const MediaFolderService_1 = __importDefault(require("./MediaFolderService"));
const streamPipeline = (0, util_1.promisify)(stream_1.pipeline);
class FileDownloadService {
    constructor() {
        this.baseUploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
        this.maxFileSize = parseInt(process.env.MAX_FILE_SIZE || '50000000'); // 50MB
        this.defaultAllowedTypes = [
            // Images
            'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
            // Documents
            'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            // Text
            'text/plain', 'text/csv', 'application/json', 'text/html',
            // Audio
            'audio/mpeg', 'audio/wav', 'audio/ogg',
            // Video
            'video/mp4', 'video/avi', 'video/mov', 'video/webm',
            // Archives
            'application/zip', 'application/x-rar-compressed'
        ];
    }
    /**
     * Download file from URL and save to local storage
     */
    async downloadFromUrl(fileUrl, options) {
        try {
            // Validate URL
            if (!this.isValidUrl(fileUrl)) {
                throw new Error('Invalid URL provided');
            }
            // Get file info from URL
            const response = await axios_1.default.head(fileUrl, {
                timeout: 10000, // 10 seconds timeout
                maxRedirects: 5
            });
            const contentLength = parseInt(response.headers['content-length'] || '0');
            const contentType = response.headers['content-type'] || 'application/octet-stream';
            // Validate file size
            const maxSize = options.maxSize || this.maxFileSize;
            if (contentLength > maxSize) {
                throw new Error(`File too large. Size: ${contentLength}, Max: ${maxSize}`);
            }
            // Validate MIME type
            const allowedTypes = options.allowedMimeTypes || this.defaultAllowedTypes;
            if (!allowedTypes.includes(contentType)) {
                throw new Error(`File type not allowed: ${contentType}`);
            }
            // Extract filename from URL
            const urlPath = new URL(fileUrl).pathname;
            const originalName = options.customFilename || path_1.default.basename(urlPath) || 'downloaded_file';
            // Ensure filename has proper extension
            const finalFilename = this.ensureProperExtension(originalName, contentType);
            // Create destination path
            const destinationPath = await this.createDestinationPath(options.folder_id, finalFilename);
            // Download file
            const downloadResponse = await axios_1.default.get(fileUrl, {
                responseType: 'stream',
                timeout: 60000, // 60 seconds for download
                maxRedirects: 5
            });
            // Save file using stream
            await streamPipeline(downloadResponse.data, fs_1.default.createWriteStream(destinationPath.path));
            // Get actual file size
            const stats = fs_1.default.statSync(destinationPath.path);
            const actualSize = stats.size;
            return {
                filename: destinationPath.filename,
                originalName: originalName,
                path: destinationPath.path,
                size: actualSize,
                mimeType: contentType,
                url: destinationPath.url,
                encoding: downloadResponse.headers['content-encoding']
            };
        }
        catch (error) {
            if (error.code === 'ENOTFOUND') {
                throw new Error('URL not found or network error');
            }
            else if (error.code === 'ECONNREFUSED') {
                throw new Error('Connection refused by server');
            }
            else if (error.message.includes('timeout')) {
                throw new Error('Download timeout - file too large or server too slow');
            }
            throw new Error(`Download failed: ${error.message}`);
        }
    }
    /**
     * Validate if string is a valid URL
     */
    isValidUrl(urlString) {
        try {
            const url = new URL(urlString);
            return url.protocol === 'http:' || url.protocol === 'https:';
        }
        catch {
            return false;
        }
    }
    /**
     * Ensure filename has proper extension based on MIME type
     */
    ensureProperExtension(filename, mimeType) {
        const ext = path_1.default.extname(filename).toLowerCase();
        // MIME type to extension mapping
        const mimeToExt = {
            'image/jpeg': '.jpg',
            'image/png': '.png',
            'image/gif': '.gif',
            'image/webp': '.webp',
            'image/svg+xml': '.svg',
            'application/pdf': '.pdf',
            'application/msword': '.doc',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
            'application/vnd.ms-excel': '.xls',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
            'text/plain': '.txt',
            'text/csv': '.csv',
            'application/json': '.json',
            'text/html': '.html',
            'audio/mpeg': '.mp3',
            'audio/wav': '.wav',
            'video/mp4': '.mp4',
            'video/avi': '.avi',
            'application/zip': '.zip'
        };
        const expectedExt = mimeToExt[mimeType];
        if (expectedExt && !ext) {
            return filename + expectedExt;
        }
        else if (expectedExt && ext !== expectedExt) {
            const nameWithoutExt = path_1.default.basename(filename, ext);
            return nameWithoutExt + expectedExt;
        }
        return filename;
    }
    /**
     * Create destination path for file
     */
    async createDestinationPath(folderId, originalFilename) {
        const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
        let finalDir;
        // Handle root folder (folder_id = 0 or '0')
        if (!folderId || folderId === 0) {
            finalDir = baseDir;
        }
        else {
            // Get folder info from database
            const folder = await MediaFolderService_1.default.getFolderById(Number(folderId));
            if (!folder || !folder.fullPath) {
                throw new Error(`Folder with ID ${folderId} doesn't exist or has no name`);
            }
            // Create directory based on folder name
            finalDir = path_1.default.join(baseDir, folder.fullPath);
        }
        // Ensure final directory exists
        fs_1.default.mkdirSync(finalDir, { recursive: true });
        // Generate final filename
        const ext = path_1.default.extname(originalFilename);
        const name = path_1.default.basename(originalFilename, ext);
        const timestamp = Date.now();
        const random = crypto_1.default.randomBytes(6).toString('hex');
        const finalFilename = `${name}_${timestamp}_${random}${ext}`;
        const finalPath = path_1.default.join(finalDir, finalFilename);
        return {
            filename: finalFilename,
            path: finalPath,
            url: generateFileUrl(finalPath)
        };
    }
    /**
     * Generate public URL for file
     */
    generatePublicUrl(filePath) {
        const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
        const relativePath = path_1.default.relative(baseDir, filePath);
        return `${relativePath.replace(/\\/g, '/')}`;
    }
    /**
     * Get file info from URL without downloading
     */
    async getFileInfo(fileUrl) {
        try {
            if (!this.isValidUrl(fileUrl)) {
                throw new Error('Invalid URL provided');
            }
            const response = await axios_1.default.head(fileUrl, {
                timeout: 10000,
                maxRedirects: 5
            });
            const urlPath = new URL(fileUrl).pathname;
            const filename = path_1.default.basename(urlPath) || 'unknown_file';
            return {
                size: parseInt(response.headers['content-length'] || '0'),
                mimeType: response.headers['content-type'] || 'application/octet-stream',
                filename: filename,
                lastModified: response.headers['last-modified']
            };
        }
        catch (error) {
            throw new Error(`Failed to get file info: ${error.message}`);
        }
    }
    /**
     * Delete file from storage
     */
    async deleteFile(filePath) {
        try {
            if (fs_1.default.existsSync(filePath)) {
                fs_1.default.unlinkSync(filePath);
                return true;
            }
            return false;
        }
        catch (error) {
            throw new Error(`Failed to delete file: ${error.message}`);
        }
    }
    /**
     * Move file to different folder
     */
    async moveFile(currentPath, newUserId, newFolderId, filename) {
        try {
            const destination = await this.createDestinationPath(newFolderId, filename);
            // Move file
            fs_1.default.renameSync(currentPath, destination.path);
            return destination.path;
        }
        catch (error) {
            throw new Error(`Failed to move file: ${error.message}`);
        }
    }
}
const generateFileUrl = (filePath) => {
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const relativePath = path_1.default.relative(baseDir, filePath);
    return `${relativePath.replace(/\\/g, '/')}`;
};
exports.default = new FileDownloadService();
