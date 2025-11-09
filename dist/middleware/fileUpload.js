"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractFileMetadata = exports.generateFileUrl = exports.cleanupTempFiles = exports.handleMulterError = exports.processUploadedFiles = exports.uploadFields = exports.uploadMultiple = exports.uploadSingle = exports.moveFileToFinalLocation = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const crypto_1 = __importDefault(require("crypto"));
const MediaFolderService_1 = __importDefault(require("../services/MediaFolderService"));
// Temporary storage configuration - save to temp directory first
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        // Always save to temp directory first
        const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
        const tempDir = path_1.default.join(baseDir, 'temp');
        // Ensure temp directory exists
        fs_1.default.mkdirSync(tempDir, { recursive: true });
        cb(null, tempDir);
    },
    filename: (req, file, cb) => {
        // Generate unique temporary filename
        const ext = path_1.default.extname(file.originalname);
        const name = path_1.default.basename(file.originalname, ext);
        const timestamp = Date.now();
        const random = crypto_1.default.randomBytes(6).toString('hex');
        const tempName = `temp_${timestamp}_${random}_${name}${ext}`;
        cb(null, tempName);
    }
});
// File filter for security
const fileFilter = (req, file, cb) => {
    // Define allowed MIME types
    const allowedMimeTypes = [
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
    // Check file extension as additional security
    const allowedExtensions = [
        '.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg',
        '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
        '.txt', '.csv', '.json', '.html', '.xml',
        '.mp3', '.wav', '.ogg', '.m4a',
        '.mp4', '.avi', '.mov', '.wmv', '.webm',
        '.zip', '.rar', '.tar', '.7z'
    ];
    const fileExt = path_1.default.extname(file.originalname).toLowerCase();
    if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(fileExt)) {
        cb(null, true);
    }
    else {
        cb(new Error(`File type not allowed. Allowed types: ${allowedMimeTypes.join(', ')}`), false);
    }
};
// Multer configuration
const upload = (0, multer_1.default)({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE || '50000000'), // 50MB default
        files: parseInt(process.env.MAX_FILES_PER_REQUEST || '10') // 10 files max per request
    }
});
// Function to move file from temp to final location
const moveFileToFinalLocation = async (tempFilePath, originalName, folderId) => {
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    let finalDir;
    // Handle root folder (folder_id = 0 or '0')
    if (folderId === 0 || folderId === '0' || !folderId) {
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
    const ext = path_1.default.extname(originalName);
    const name = path_1.default.basename(originalName, ext);
    const timestamp = Date.now();
    const random = crypto_1.default.randomBytes(6).toString('hex');
    const finalFilename = `${name}_${timestamp}_${random}${ext}`;
    const finalPath = path_1.default.join(finalDir, finalFilename);
    // Move file from temp to final location
    fs_1.default.renameSync(tempFilePath, finalPath);
    return {
        filename: finalFilename,
        path: finalPath,
        url: (0, exports.generateFileUrl)(finalPath)
    };
};
exports.moveFileToFinalLocation = moveFileToFinalLocation;
// Middleware functions
exports.uploadSingle = upload.single('file');
exports.uploadMultiple = upload.array('files', 10);
exports.uploadFields = upload.fields([
    { name: 'file', maxCount: 1 },
    { name: 'files', maxCount: 10 }
]);
// Process uploaded files middleware - move from temp to final location
const processUploadedFiles = async (req, res, next) => {
    try {
        const { folder_id } = req.body;
        // Validate folder_id if provided (and not root)
        if (folder_id && folder_id !== 0 && folder_id !== '0') {
            const folder = await MediaFolderService_1.default.getFolderById(Number(folder_id));
            if (!folder) {
                // Clean up temp files before returning error
                if (req.file && fs_1.default.existsSync(req.file.path)) {
                    fs_1.default.unlinkSync(req.file.path);
                }
                if (req.files && Array.isArray(req.files)) {
                    req.files.forEach(file => {
                        if (fs_1.default.existsSync(file.path)) {
                            fs_1.default.unlinkSync(file.path);
                        }
                    });
                }
                return res.status(400).json({
                    status: 'error',
                    message: `Folder with ID ${folder_id} doesn't exist`
                });
            }
        }
        // Process single file
        if (req.file) {
            try {
                const movedFile = await (0, exports.moveFileToFinalLocation)(req.file.path, req.file.originalname, folder_id || 0);
                // Update file info
                req.file.filename = movedFile.filename;
                req.file.path = movedFile.path;
                req.file.url = movedFile.url;
            }
            catch (error) {
                // Clean up temp file on error
                if (fs_1.default.existsSync(req.file.path)) {
                    fs_1.default.unlinkSync(req.file.path);
                }
                return res.status(400).json({
                    status: 'error',
                    message: `Failed to move file: ${error.message}`
                });
            }
        }
        // Process multiple files
        if (req.files && Array.isArray(req.files)) {
            const errors = [];
            const successfulFiles = [];
            for (const file of req.files) {
                try {
                    const movedFile = await (0, exports.moveFileToFinalLocation)(file.path, file.originalname, folder_id || 0);
                    // Update file info
                    file.filename = movedFile.filename;
                    file.path = movedFile.path;
                    file.url = movedFile.url;
                    successfulFiles.push(file);
                }
                catch (error) {
                    // Clean up temp file on error
                    if (fs_1.default.existsSync(file.path)) {
                        fs_1.default.unlinkSync(file.path);
                    }
                    errors.push(`File ${file.originalname}: ${error.message}`);
                }
            }
            // Update req.files to only include successful files
            req.files = successfulFiles;
            // If there were errors but some files succeeded, include error info
            if (errors.length > 0) {
                req.fileErrors = errors;
            }
            // If all files failed, return error
            if (req.files.length === 0 && errors.length > 0) {
                return res.status(400).json({
                    status: 'error',
                    message: 'All files failed to upload',
                    errors: errors
                });
            }
        }
        next();
    }
    catch (error) {
        // Clean up any temp files on unexpected error
        if (req.file && fs_1.default.existsSync(req.file.path)) {
            fs_1.default.unlinkSync(req.file.path);
        }
        if (req.files && Array.isArray(req.files)) {
            req.files.forEach(file => {
                if (fs_1.default.existsSync(file.path)) {
                    fs_1.default.unlinkSync(file.path);
                }
            });
        }
        res.status(500).json({
            status: 'error',
            message: `File processing failed: ${error.message}`
        });
    }
};
exports.processUploadedFiles = processUploadedFiles;
// Error handling middleware for multer
const handleMulterError = (error, req, res, next) => {
    // Clean up temp files on multer error
    if (req.file && req.file.path && fs_1.default.existsSync(req.file.path)) {
        fs_1.default.unlinkSync(req.file.path);
    }
    if (req.files && Array.isArray(req.files)) {
        req.files.forEach(file => {
            if (file.path && fs_1.default.existsSync(file.path)) {
                fs_1.default.unlinkSync(file.path);
            }
        });
    }
    if (error instanceof multer_1.default.MulterError) {
        switch (error.code) {
            case 'LIMIT_FILE_SIZE':
                return res.status(400).json({
                    status: 'error',
                    message: `File too large. Maximum size: ${process.env.MAX_FILE_SIZE || '50MB'}`
                });
            case 'LIMIT_FILE_COUNT':
                return res.status(400).json({
                    status: 'error',
                    message: `Too many files. Maximum: ${process.env.MAX_FILES_PER_REQUEST || '10'}`
                });
            case 'LIMIT_UNEXPECTED_FILE':
                return res.status(400).json({
                    status: 'error',
                    message: 'Unexpected file field'
                });
            default:
                return res.status(400).json({
                    status: 'error',
                    message: error.message
                });
        }
    }
    else if (error) {
        return res.status(400).json({
            status: 'error',
            message: error.message
        });
    }
    next();
};
exports.handleMulterError = handleMulterError;
// Utility function to clean up temp files (for maintenance)
const cleanupTempFiles = (maxAgeHours = 24) => {
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const tempDir = path_1.default.join(baseDir, 'temp');
    if (!fs_1.default.existsSync(tempDir))
        return 0;
    const maxAge = maxAgeHours * 60 * 60 * 1000; // Convert to milliseconds
    const now = Date.now();
    let deletedCount = 0;
    try {
        const files = fs_1.default.readdirSync(tempDir);
        files.forEach(file => {
            const filePath = path_1.default.join(tempDir, file);
            const stats = fs_1.default.statSync(filePath);
            if (now - stats.mtime.getTime() > maxAge) {
                fs_1.default.unlinkSync(filePath);
                deletedCount++;
            }
        });
    }
    catch (error) {
        console.error('Error cleaning up temp files:', error);
    }
    return deletedCount;
};
exports.cleanupTempFiles = cleanupTempFiles;
// Utility function to generate file URL
const generateFileUrl = (filePath) => {
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const relativePath = path_1.default.relative(baseDir, filePath);
    return `${relativePath.replace(/\\/g, '/')}`;
};
exports.generateFileUrl = generateFileUrl;
// Utility function to extract file metadata
const extractFileMetadata = (file, req) => {
    return {
        originalName: file.originalname,
        filename: file.filename,
        path: file.path,
        size: file.size,
        mimeType: file.mimetype,
        url: file.url,
        encoding: file.encoding
    };
};
exports.extractFileMetadata = extractFileMetadata;
exports.default = upload;
