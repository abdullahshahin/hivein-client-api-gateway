"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fileUpload_1 = require("../middleware/fileUpload");
const MediaFileService_1 = __importDefault(require("../services/MediaFileService"));
const UnsplashService_1 = __importDefault(require("../services/UnsplashService"));
const FileDownloadService_1 = __importDefault(require("../services/FileDownloadService"));
class MediaFileController {
    /**
     * @swagger
     * /api/media/files/unsplash/search:
     *   get:
     *     summary: Search Unsplash photos with optional auto-save
     *     tags: [MediaFiles, Unsplash]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           default: 1
     *         description: Page number
     *       - in: query
     *         name: per_page
     *         schema:
     *           type: integer
     *           default: 20
     *           maximum: 30
     *         description: Number of photos per page
     *       - in: query
     *         name: orientation
     *         schema:
     *           type: string
     *           enum: [landscape, portrait, squarish]
     *         description: Photo orientation
     *       - in: query
     *         name: color
     *         schema:
     *           type: string
     *           enum: [black_and_white, black, white, yellow, orange, red, purple, magenta, green, teal, blue]
     *         description: Photo color
     *       - in: query
     *         name: order_by
     *         schema:
     *           type: string
     *           enum: [latest, oldest, popular]
     *           default: relevant
     *         description: Sort order
     *       - in: query
     *         name: auto_save
     *         schema:
     *           type: boolean
     *           default: false
     *         description: Automatically download and save all photos from search results
     *       - in: query
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: User ID (required if auto_save is true)
     *       - in: query
     *         name: folder_id
     *         schema:
     *           type: integer
     *           default: 0
     *         description: Folder ID for saved photos
     *       - in: query
     *         name: size
     *         schema:
     *           type: string
     *           enum: [raw, full, regular, small, thumb]
     *           default: regular
     *         description: Image size to download (if auto_save is true)
     *       - in: query
     *         name: filename_prefix
     *         schema:
     *           type: string
     *         description: Prefix for saved filenames
     *     responses:
     *       200:
     *         description: Search results from Unsplash with optional saved files
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     total:
     *                       type: integer
     *                     total_pages:
     *                       type: integer
     *                     photos:
     *                       type: array
     *                       items:
     *                         type: object
     *                     saved_files:
     *                       type: array
     *                       description: Only present if auto_save is true
     */
    async searchUnsplashPhotos(req, res) {
        try {
            const { q, page, per_page, orientation, color, order_by, auto_save, user_id, folder_id, size, filename_prefix } = req.query;
            if (!q || typeof q !== 'string') {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            // Validate auto_save requirements
            const shouldAutoSave = auto_save;
            if (shouldAutoSave && !user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required when auto_save is enabled'
                });
                return;
            }
            const searchOptions = {
                query: q,
                page: page ? parseInt(page) : 1,
                per_page: per_page ? parseInt(per_page) : 20,
                orientation: orientation,
                color: color,
                order_by: order_by
            };
            const mediaOptions = {
                shouldAutoSave: auto_save,
                user_id: parseInt(user_id),
                folder_id: folder_id ? parseInt(folder_id) : 0,
                size: size || 'regular',
                filename_prefix: filename_prefix,
                search_context: q
            };
            const results = await UnsplashService_1.default.searchPhotos(searchOptions, mediaOptions);
            res.status(200).json({
                status: 'success',
                data: results
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/unsplash/industry/{industry}:
     *   get:
     *     summary: Get photos by industry with optional auto-save
     *     tags: [MediaFiles, Unsplash]
     *     parameters:
     *       - in: path
     *         name: industry
     *         required: true
     *         schema:
     *           type: string
     *           enum: [technology, healthcare, finance, education, retail, manufacturing, construction, food, travel, real-estate, automotive, fashion, fitness, agriculture]
     *         description: Industry type
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           default: 1
     *         description: Page number
     *       - in: query
     *         name: per_page
     *         schema:
     *           type: integer
     *           default: 20
     *         description: Number of photos per page
     *       - in: query
     *         name: auto_save
     *         schema:
     *           type: boolean
     *           default: false
     *         description: Automatically download and save all photos
     *       - in: query
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: User ID (required if auto_save is true)
     *       - in: query
     *         name: folder_id
     *         schema:
     *           type: integer
     *           default: 0
     *         description: Folder ID for saved photos
     *       - in: query
     *         name: size
     *         schema:
     *           type: string
     *           enum: [raw, full, regular, small, thumb]
     *           default: regular
     *         description: Image size to download
     *       - in: query
     *         name: filename_prefix
     *         schema:
     *           type: string
     *         description: Prefix for saved filenames
     *     responses:
     *       200:
     *         description: Industry-specific photos from Unsplash with optional saved files
     */
    async getUnsplashIndustryPhotos(req, res) {
        try {
            const { industry } = req.params;
            const { page, per_page, auto_save, user_id, folder_id, size, filename_prefix } = req.query;
            if (!industry) {
                res.status(400).json({
                    status: 'error',
                    message: 'Industry parameter is required'
                });
                return;
            }
            // Validate auto_save requirements
            const shouldAutoSave = auto_save;
            if (shouldAutoSave && !user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required when auto_save is enabled'
                });
                return;
            }
            const options = {
                page: page ? parseInt(page) : 1,
                per_page: per_page ? parseInt(per_page) : 20
            };
            const mediaOptions = {
                shouldAutoSave: auto_save,
                user_id: parseInt(user_id),
                folder_id: folder_id ? parseInt(folder_id) : 0,
                size: size || 'regular',
                filename_prefix: filename_prefix,
                search_context: industry
            };
            const results = await UnsplashService_1.default.getIndustryPhotos(industry, options, mediaOptions);
            res.status(200).json({
                status: 'success',
                data: results
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/unsplash/product/{productType}:
     *   get:
     *     summary: Get product photos with optional auto-save
     *     tags: [MediaFiles, Unsplash]
     *     parameters:
     *       - in: path
     *         name: productType
     *         required: true
     *         schema:
     *           type: string
     *         description: Product type (e.g., "smartphone", "laptop", "shoes")
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           default: 1
     *         description: Page number
     *       - in: query
     *         name: per_page
     *         schema:
     *           type: integer
     *           default: 20
     *         description: Number of photos per page
     *       - in: query
     *         name: auto_save
     *         schema:
     *           type: boolean
     *           default: false
     *         description: Automatically download and save all photos
     *       - in: query
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: User ID (required if auto_save is true)
     *       - in: query
     *         name: folder_id
     *         schema:
     *           type: integer
     *           default: 0
     *         description: Folder ID for saved photos
     *       - in: query
     *         name: size
     *         schema:
     *           type: string
     *           enum: [raw, full, regular, small, thumb]
     *           default: regular
     *         description: Image size to download
     *       - in: query
     *         name: filename_prefix
     *         schema:
     *           type: string
     *         description: Prefix for saved filenames
     *     responses:
     *       200:
     *         description: Product-specific photos from Unsplash with optional saved files
     */
    async getUnsplashProductPhotos(req, res) {
        try {
            const { productType } = req.params;
            const { page, per_page, auto_save, user_id, folder_id, size, filename_prefix } = req.query;
            if (!productType) {
                res.status(400).json({
                    status: 'error',
                    message: 'Product type parameter is required'
                });
                return;
            }
            // Validate auto_save requirements
            const shouldAutoSave = auto_save;
            if (shouldAutoSave && !user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required when auto_save is enabled'
                });
                return;
            }
            const options = {
                page: page ? parseInt(page) : 1,
                per_page: per_page ? parseInt(per_page) : 20
            };
            const mediaOptions = {
                shouldAutoSave: auto_save,
                user_id: parseInt(user_id),
                folder_id: folder_id ? parseInt(folder_id) : 0,
                size: size || 'regular',
                filename_prefix: filename_prefix,
                search_context: productType
            };
            const results = await UnsplashService_1.default.getProductPhotos(productType, options, mediaOptions);
            res.status(200).json({
                status: 'success',
                data: results
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/unsplash/mood/{mood}:
     *   get:
     *     summary: Get photos by mood/style with optional auto-save
     *     tags: [MediaFiles, Unsplash]
     *     parameters:
     *       - in: path
     *         name: mood
     *         required: true
     *         schema:
     *           type: string
     *           enum: [professional, casual, modern, vintage, creative, luxury, natural, energetic, calm, bright, dark]
     *         description: Mood or style
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           default: 1
     *         description: Page number
     *       - in: query
     *         name: per_page
     *         schema:
     *           type: integer
     *           default: 20
     *         description: Number of photos per page
     *       - in: query
     *         name: auto_save
     *         schema:
     *           type: boolean
     *           default: false
     *         description: Automatically download and save all photos
     *       - in: query
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: User ID (required if auto_save is true)
     *       - in: query
     *         name: folder_id
     *         schema:
     *           type: integer
     *           default: 0
     *         description: Folder ID for saved photos
     *       - in: query
     *         name: size
     *         schema:
     *           type: string
     *           enum: [raw, full, regular, small, thumb]
     *           default: regular
     *         description: Image size to download
     *       - in: query
     *         name: filename_prefix
     *         schema:
     *           type: string
     *         description: Prefix for saved filenames
     *     responses:
     *       200:
     *         description: Mood-specific photos from Unsplash with optional saved files
     */
    async getUnsplashMoodPhotos(req, res) {
        try {
            const { mood } = req.params;
            const { page, per_page, auto_save, user_id, folder_id, size, filename_prefix } = req.query;
            if (!mood) {
                res.status(400).json({
                    status: 'error',
                    message: 'Mood parameter is required'
                });
                return;
            }
            // Validate auto_save requirements
            const shouldAutoSave = auto_save;
            if (shouldAutoSave && !user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required when auto_save is enabled'
                });
                return;
            }
            const options = {
                page: page ? parseInt(page) : 1,
                per_page: per_page ? parseInt(per_page) : 20
            };
            const mediaOptions = {
                shouldAutoSave: auto_save,
                user_id: parseInt(user_id),
                folder_id: folder_id ? parseInt(folder_id) : 0,
                size: size || 'regular',
                filename_prefix: filename_prefix,
                search_context: mood
            };
            const results = await UnsplashService_1.default.getMoodPhotos(mood, options, mediaOptions);
            res.status(200).json({
                status: 'success',
                data: results
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files:
     *   get:
     *     summary: Get all media files
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *         description: Page number
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *         description: Number of items per page
     *       - in: query
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: Filter by user ID
     *       - in: query
     *         name: folder_id
     *         schema:
     *           type: integer
     *         description: Filter by folder ID
     *       - in: query
     *         name: mime_type
     *         schema:
     *           type: string
     *         description: Filter by MIME type
     *     responses:
     *       200:
     *         description: A list of media files
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: array
     *                   items:
     *                     $ref: '#/components/schemas/MediaFile'
     */
    async getAllFiles(req, res) {
        try {
            const { page, limit, user_id, folder_id, mime_type } = req.query;
            const filter = {};
            if (user_id)
                filter.user_id = parseInt(user_id);
            if (folder_id)
                filter.folder_id = parseInt(folder_id);
            if (mime_type)
                filter.mime_type = mime_type;
            const files = await MediaFileService_1.default.getAllFiles({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: files
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/{id}:
     *   get:
     *     summary: Get media file by ID
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media file ID
     *     responses:
     *       200:
     *         description: Media file details
     *       404:
     *         description: Media file not found
     */
    async getFileById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid file ID'
                });
                return;
            }
            const file = await MediaFileService_1.default.getFileById(id);
            if (!file) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media file not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: file
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/folder/{folderId}:
     *   get:
     *     summary: Get media files by folder
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: folderId
     *         required: true
     *         schema:
     *           type: integer
     *         description: Folder ID
     *     responses:
     *       200:
     *         description: List of media files in the folder
     */
    async getFilesByFolder(req, res) {
        try {
            const folderId = parseInt(req.params.folderId || '0');
            if (isNaN(folderId) || folderId < 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid folder ID'
                });
                return;
            }
            const files = await MediaFileService_1.default.getFilesByFolder(folderId);
            res.status(200).json({
                status: 'success',
                data: files
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/user/{userId}:
     *   get:
     *     summary: Get media files by user
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: userId
     *         required: true
     *         schema:
     *           type: integer
     *         description: User ID
     *     responses:
     *       200:
     *         description: List of media files for the user
     */
    async getFilesByUser(req, res) {
        try {
            const userId = parseInt(req.params.userId || '0');
            if (isNaN(userId) || userId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid user ID'
                });
                return;
            }
            const files = await MediaFileService_1.default.getFilesByUser(userId);
            res.status(200).json({
                status: 'success',
                data: files
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files:
     *   post:
     *     summary: Create a new media file
     *     tags: [MediaFiles]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - user_id
     *               - name
     *               - mime_type
     *               - size
     *               - url
     *             properties:
     *               user_id:
     *                 type: integer
     *                 example: 1
     *               name:
     *                 type: string
     *                 example: "document.pdf"
     *               alt:
     *                 type: string
     *                 example: "Important document"
     *               folder_id:
     *                 type: integer
     *                 example: 1
     *               mime_type:
     *                 type: string
     *                 example: "application/pdf"
     *               size:
     *                 type: integer
     *                 example: 1024000
     *               url:
     *                 type: string
     *                 example: "/uploads/document.pdf"
     *               options:
     *                 type: string
     *                 example: "{\"thumbnail\": \"/thumbs/document.jpg\"}"
     *     responses:
     *       201:
     *         description: Created media file
     */
    async createFile(req, res) {
        try {
            const { user_id, name, alt, folder_id, mime_type, size, url, options } = req.body;
            if (!user_id || !name || !mime_type || !size || !url) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID, name, MIME type, size, and URL are required'
                });
                return;
            }
            const file = await MediaFileService_1.default.createFile({
                user_id,
                name,
                alt: alt || null,
                folder_id: folder_id || 0,
                mime_type,
                size,
                url,
                options: options || null
            });
            res.status(201).json({
                status: 'success',
                data: file,
                message: 'Media file created successfully'
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/{id}:
     *   put:
     *     summary: Update a media file
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media file ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               alt:
     *                 type: string
     *               folder_id:
     *                 type: integer
     *               options:
     *                 type: string
     *     responses:
     *       200:
     *         description: Updated media file
     *       404:
     *         description: Media file not found
     */
    async updateFile(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const updateData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid file ID'
                });
                return;
            }
            const file = await MediaFileService_1.default.updateFile(id, updateData);
            if (!file) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media file not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: file,
                message: 'Media file updated successfully'
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/{id}:
     *   delete:
     *     summary: Delete a media file
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media file ID
     *     responses:
     *       200:
     *         description: Media file deleted
     *       404:
     *         description: Media file not found
     */
    async deleteFile(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid file ID'
                });
                return;
            }
            const success = await MediaFileService_1.default.deleteFile(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media file not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Media file deleted successfully'
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/search:
     *   get:
     *     summary: Search media files
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching media files
     */
    async searchFiles(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const files = await MediaFileService_1.default.searchFiles(query);
            res.status(200).json({
                status: 'success',
                data: files
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/type/{mimeType}:
     *   get:
     *     summary: Get media files by MIME type
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: mimeType
     *         required: true
     *         schema:
     *           type: string
     *         description: MIME type (e.g., image, video, audio)
     *     responses:
     *       200:
     *         description: List of media files of the specified type
     */
    /**
     * @swagger
     * /api/media/files/type/{mimeType}:
     *   get:
     *     summary: Get media files by MIME type
     *     tags: [MediaFiles]
     *     parameters:
     *       - in: path
     *         name: mimeType
     *         required: true
     *         schema:
     *           type: string
     *         description: MIME type (e.g., image, video, audio)
     *     responses:
     *       200:
     *         description: List of media files of the specified type
     */
    async getFilesByMimeType(req, res) {
        try {
            const mimeType = req.params.mimeType;
            if (!mimeType) {
                res.status(400).json({
                    status: 'error',
                    message: 'MIME type is required'
                });
                return;
            }
            const files = await MediaFileService_1.default.getFilesByMimeType(mimeType);
            res.status(200).json({
                status: 'success',
                data: files
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/upload:
     *   post:
     *     summary: Upload a file via multipart form
     *     tags: [MediaFiles]
     *     consumes:
     *       - multipart/form-data
     *     requestBody:
     *       required: true
     *       content:
     *         multipart/form-data:
     *           schema:
     *             type: object
     *             required:
     *               - file
     *               - user_id
     *             properties:
     *               file:
     *                 type: string
     *                 format: binary
     *                 description: File to upload
     *               user_id:
     *                 type: integer
     *                 description: User ID
     *                 example: 1
     *               folder_id:
     *                 type: integer
     *                 description: Folder ID (defaults to 0 for root)
     *                 example: 1
     *               alt:
     *                 type: string
     *                 description: Alternative text for the file
     *                 example: "Profile picture"
     *               options:
     *                 type: string
     *                 description: JSON string with additional options
     *                 example: "{\"quality\": 85}"
     *     responses:
     *       201:
     *         description: File uploaded successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/MediaFile'
     *                 message:
     *                   type: string
     *                   example: File uploaded successfully
     *       400:
     *         description: Bad request or file validation error
     *       413:
     *         description: File too large
     */
    async uploadFile(req, res) {
        try {
            const file = req.file;
            const { user_id, folder_id, alt, options } = req.body;
            if (!file) {
                res.status(400).json({
                    status: 'error',
                    message: 'No file uploaded'
                });
                return;
            }
            if (!user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required'
                });
                return;
            }
            // Extract file metadata
            const fileMetadata = (0, fileUpload_1.extractFileMetadata)(file, req);
            // Create media file record
            const mediaFile = await MediaFileService_1.default.createFile({
                user_id: parseInt(user_id),
                name: fileMetadata.originalName,
                alt: alt || null,
                folder_id: folder_id ? parseInt(folder_id) : 0,
                mime_type: fileMetadata.mimeType,
                size: fileMetadata.size,
                url: fileMetadata.url,
                options: options || null
            });
            res.status(201).json({
                status: 'success',
                data: mediaFile,
                message: 'File uploaded successfully'
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/upload-multiple:
     *   post:
     *     summary: Upload multiple files via multipart form
     *     tags: [MediaFiles]
     *     consumes:
     *       - multipart/form-data
     *     requestBody:
     *       required: true
     *       content:
     *         multipart/form-data:
     *           schema:
     *             type: object
     *             required:
     *               - files
     *               - user_id
     *             properties:
     *               files:
     *                 type: array
     *                 items:
     *                   type: string
     *                   format: binary
     *                 description: Files to upload
     *               user_id:
     *                 type: integer
     *                 description: User ID
     *                 example: 1
     *               folder_id:
     *                 type: integer
     *                 description: Folder ID (defaults to 0 for root)
     *                 example: 1
     *               options:
     *                 type: string
     *                 description: JSON string with additional options
     *                 example: "{\"quality\": 85}"
     *     responses:
     *       201:
     *         description: Files uploaded successfully
     *       400:
     *         description: Bad request or file validation error
     */
    async uploadMultipleFiles(req, res) {
        try {
            const files = req.files;
            const { user_id, folder_id, options } = req.body;
            if (!files || files.length === 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'No files uploaded'
                });
                return;
            }
            if (!user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required'
                });
                return;
            }
            const uploadedFiles = [];
            const errors = [];
            for (const file of files) {
                try {
                    // Extract file metadata
                    const fileMetadata = (0, fileUpload_1.extractFileMetadata)(file, req);
                    // Create media file record
                    const mediaFile = await MediaFileService_1.default.createFile({
                        user_id: parseInt(user_id),
                        name: fileMetadata.originalName,
                        alt: null,
                        folder_id: folder_id ? parseInt(folder_id) : 0,
                        mime_type: fileMetadata.mimeType,
                        size: fileMetadata.size,
                        url: fileMetadata.url,
                        options: options || null
                    });
                    uploadedFiles.push(mediaFile);
                }
                catch (error) {
                    errors.push({
                        filename: file.originalname,
                        error: error.message
                    });
                }
            }
            res.status(201).json({
                status: 'success',
                data: {
                    uploaded: uploadedFiles,
                    errors: errors
                },
                message: `${uploadedFiles.length} files uploaded successfully${errors.length > 0 ? `, ${errors.length} files failed` : ''}`
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/upload-from-url:
     *   post:
     *     summary: Download and add file from URL
     *     tags: [MediaFiles]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_url
     *               - user_id
     *             properties:
     *               file_url:
     *                 type: string
     *                 format: uri
     *                 description: URL of the file to download
     *                 example: "https://example.com/image.jpg"
     *               user_id:
     *                 type: integer
     *                 description: User ID
     *                 example: 1
     *               folder_id:
     *                 type: integer
     *                 description: Folder ID (defaults to 0 for root)
     *                 example: 1
     *               alt:
     *                 type: string
     *                 description: Alternative text for the file
     *                 example: "Downloaded image"
     *               custom_filename:
     *                 type: string
     *                 description: Custom filename (optional)
     *                 example: "my-image.jpg"
     *               options:
     *                 type: string
     *                 description: JSON string with additional options
     *                 example: "{\"source\": \"external\"}"
     *     responses:
     *       201:
     *         description: File downloaded and added successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/MediaFile'
     *                 message:
     *                   type: string
     *                   example: File downloaded and added successfully
     *       400:
     *         description: Bad request or invalid URL
     *       413:
     *         description: File too large
     *       415:
     *         description: Unsupported file type
     */
    async uploadFromUrl(req, res) {
        try {
            const { file_url, user_id, folder_id, alt, custom_filename, options } = req.body;
            if (!file_url || !user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'File URL and User ID are required'
                });
                return;
            }
            // Download file from URL
            const downloadResult = await FileDownloadService_1.default.downloadFromUrl(file_url, {
                user_id: parseInt(user_id),
                folder_id: folder_id ? parseInt(folder_id) : 0,
                customFilename: custom_filename
            });
            // Create media file record
            const mediaFile = await MediaFileService_1.default.createFile({
                user_id: parseInt(user_id),
                name: downloadResult.originalName,
                alt: alt || null,
                folder_id: folder_id ? parseInt(folder_id) : 0,
                mime_type: downloadResult.mimeType,
                size: downloadResult.size,
                url: downloadResult.url,
                options: options || JSON.stringify({
                    source: 'url_download',
                    original_url: file_url,
                    download_date: new Date().toISOString()
                })
            });
            res.status(201).json({
                status: 'success',
                data: mediaFile,
                message: 'File downloaded and added successfully'
            });
        }
        catch (error) {
            let statusCode = 500;
            if (error.message.includes('Invalid URL') ||
                error.message.includes('URL not found') ||
                error.message.includes('Connection refused')) {
                statusCode = 400;
            }
            else if (error.message.includes('File too large') ||
                error.message.includes('Download timeout')) {
                statusCode = 413;
            }
            else if (error.message.includes('File type not allowed')) {
                statusCode = 415;
            }
            res.status(statusCode).json({
                status: 'error',
                message: error.message
            });
        }
    }
    /**
     * @swagger
     * /api/media/files/url-info:
     *   post:
     *     summary: Get file information from URL without downloading
     *     tags: [MediaFiles]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_url
     *             properties:
     *               file_url:
     *                 type: string
     *                 format: uri
     *                 description: URL of the file to check
     *                 example: "https://example.com/image.jpg"
     *     responses:
     *       200:
     *         description: File information retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     size:
     *                       type: integer
     *                       example: 1024000
     *                     mimeType:
     *                       type: string
     *                       example: "image/jpeg"
     *                     filename:
     *                       type: string
     *                       example: "image.jpg"
     *                     lastModified:
     *                       type: string
     *                       example: "Wed, 21 Oct 2015 07:28:00 GMT"
     *       400:
     *         description: Bad request or invalid URL
     */
    async getUrlFileInfo(req, res) {
        try {
            const { file_url } = req.body;
            if (!file_url) {
                res.status(400).json({
                    status: 'error',
                    message: 'File URL is required'
                });
                return;
            }
            const fileInfo = await FileDownloadService_1.default.getFileInfo(file_url);
            res.status(200).json({
                status: 'success',
                data: fileInfo
            });
        }
        catch (error) {
            res.status(400).json({
                status: 'error',
                message: error.message
            });
        }
    }
}
exports.default = new MediaFileController();
