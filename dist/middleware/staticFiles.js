"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.serveThumbnail = exports.downloadFile = exports.secureFileAccess = exports.serveStaticFiles = void 0;
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
/**
 * Middleware for serving static uploaded files
 */
const serveStaticFiles = (app) => {
    const uploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
    // Ensure upload directory exists
    if (!fs_1.default.existsSync(uploadDir)) {
        fs_1.default.mkdirSync(uploadDir, { recursive: true });
    }
    // Serve static files from uploads directory
    app.use('/uploads', express_1.default.static(uploadDir, {
        // Security headers
        setHeaders: (res, path, stat) => {
            // Add security headers
            res.set({
                'X-Content-Type-Options': 'nosniff',
                'X-Frame-Options': 'DENY',
                'X-XSS-Protection': '1; mode=block'
            });
            // Set appropriate cache headers based on file type
            const ext = path.split('.').pop()?.toLowerCase();
            if (ext && ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext)) {
                // Cache images for 1 hour
                res.set('Cache-Control', 'public, max-age=3600');
            }
            else if (ext && ['pdf', 'doc', 'docx', 'xls', 'xlsx'].includes(ext)) {
                // Cache documents for 30 minutes
                res.set('Cache-Control', 'public, max-age=1800');
            }
            else {
                // No cache for other files
                res.set('Cache-Control', 'no-cache');
            }
        },
        // Enable directory listing for development (disable in production)
        index: process.env.NODE_ENV === 'development'
    }));
    console.log(`Static files served from: ${uploadDir}`);
};
exports.serveStaticFiles = serveStaticFiles;
/**
 * Security middleware for file access
 */
const secureFileAccess = (req, res, next) => {
    const filePath = req.path;
    const uploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const fullPath = path_1.default.join(uploadDir, filePath);
    // Prevent directory traversal attacks
    if (!fullPath.startsWith(path_1.default.resolve(uploadDir))) {
        return res.status(403).json({
            status: 'error',
            message: 'Access denied'
        });
    }
    // Check if file exists
    if (!fs_1.default.existsSync(fullPath)) {
        return res.status(404).json({
            status: 'error',
            message: 'File not found'
        });
    }
    next();
};
exports.secureFileAccess = secureFileAccess;
/**
 * File download middleware with logging
 */
const downloadFile = (req, res, next) => {
    const filePath = req.path;
    const uploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const fullPath = path_1.default.join(uploadDir, filePath);
    try {
        // Security check
        if (!fullPath.startsWith(path_1.default.resolve(uploadDir))) {
            return res.status(403).json({
                status: 'error',
                message: 'Access denied'
            });
        }
        // Check if file exists
        if (!fs_1.default.existsSync(fullPath)) {
            return res.status(404).json({
                status: 'error',
                message: 'File not found'
            });
        }
        // Get file stats
        const stats = fs_1.default.statSync(fullPath);
        const fileName = path_1.default.basename(fullPath);
        // Set headers for download
        res.set({
            'Content-Disposition': `attachment; filename="${fileName}"`,
            'Content-Length': stats.size.toString(),
            'Content-Type': 'application/octet-stream'
        });
        // Log download (you can enhance this with database logging)
        console.log(`File downloaded: ${filePath} (${stats.size} bytes)`);
        // Stream file to response
        const stream = fs_1.default.createReadStream(fullPath);
        stream.pipe(res);
    }
    catch (error) {
        console.error('File download error:', error);
        res.status(500).json({
            status: 'error',
            message: 'File download failed'
        });
    }
};
exports.downloadFile = downloadFile;
/**
 * Thumbnail serving middleware (placeholder for future implementation)
 */
const serveThumbnail = (req, res, next) => {
    const { size = '150x150' } = req.query;
    const filePath = req.params.filePath;
    // TODO: Implement thumbnail generation
    // For now, serve original file
    req.url = `/uploads/${filePath}`;
    next();
};
exports.serveThumbnail = serveThumbnail;
exports.default = exports.serveStaticFiles;
