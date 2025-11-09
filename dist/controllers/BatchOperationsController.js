"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const MediaFileService_1 = __importDefault(require("../services/MediaFileService"));
const ImageProcessingService_1 = __importDefault(require("../services/ImageProcessingService"));
class BatchOperationsController {
    /**
     * @swagger
     * /api/batch/move-files:
     *   post:
     *     summary: Move multiple files to a folder
     *     tags: [BatchOperations]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_ids
     *               - folder_id
     *             properties:
     *               file_ids:
     *                 type: array
     *                 items:
     *                   type: integer
     *                 description: Array of file IDs to move
     *                 example: [1, 2, 3]
     *               folder_id:
     *                 type: integer
     *                 description: Target folder ID
     *                 example: 5
     *     responses:
     *       200:
     *         description: Batch move operation completed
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
     *                     success:
     *                       type: integer
     *                       example: 2
     *                     failed:
     *                       type: integer
     *                       example: 1
     *                     errors:
     *                       type: array
     *                       items:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: integer
     *                           error:
     *                             type: string
     */
    async moveFiles(req, res) {
        try {
            const { file_ids, folder_id } = req.body;
            if (!file_ids || !Array.isArray(file_ids) || file_ids.length === 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'file_ids array is required and cannot be empty'
                });
                return;
            }
            if (folder_id === undefined || folder_id === null) {
                res.status(400).json({
                    status: 'error',
                    message: 'folder_id is required'
                });
                return;
            }
            const result = await MediaFileService_1.default.bulkMoveFiles(file_ids, folder_id);
            res.status(200).json({
                status: 'success',
                data: result,
                message: `Moved ${result.success} files successfully${result.failed > 0 ? `, ${result.failed} failed` : ''}`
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
     * /api/batch/delete-files:
     *   post:
     *     summary: Delete multiple files
     *     tags: [BatchOperations]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_ids
     *             properties:
     *               file_ids:
     *                 type: array
     *                 items:
     *                   type: integer
     *                 description: Array of file IDs to delete
     *                 example: [1, 2, 3]
     *               confirm:
     *                 type: boolean
     *                 description: Confirmation flag
     *                 example: true
     *     responses:
     *       200:
     *         description: Batch delete operation completed
     */
    async deleteFiles(req, res) {
        try {
            const { file_ids, confirm } = req.body;
            if (!file_ids || !Array.isArray(file_ids) || file_ids.length === 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'file_ids array is required and cannot be empty'
                });
                return;
            }
            if (!confirm) {
                res.status(400).json({
                    status: 'error',
                    message: 'confirm flag must be true to delete files'
                });
                return;
            }
            const result = await MediaFileService_1.default.bulkDeleteFiles(file_ids);
            res.status(200).json({
                status: 'success',
                data: result,
                message: `Deleted ${result.success} files successfully${result.failed > 0 ? `, ${result.failed} failed` : ''}`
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
     * /api/batch/optimize-images:
     *   post:
     *     summary: Optimize multiple images
     *     tags: [BatchOperations]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_ids
     *             properties:
     *               file_ids:
     *                 type: array
     *                 items:
     *                   type: integer
     *                 description: Array of image file IDs to optimize
     *                 example: [1, 2, 3]
     *               quality:
     *                 type: integer
     *                 minimum: 1
     *                 maximum: 100
     *                 description: Image quality (1-100)
     *                 example: 85
     *               format:
     *                 type: string
     *                 enum: [jpeg, png, webp]
     *                 description: Output format
     *                 example: jpeg
     *               progressive:
     *                 type: boolean
     *                 description: Enable progressive encoding
     *                 example: true
     *     responses:
     *       200:
     *         description: Batch optimization completed
     */
    async optimizeImages(req, res) {
        try {
            const { file_ids, quality, format, progressive } = req.body;
            if (!file_ids || !Array.isArray(file_ids) || file_ids.length === 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'file_ids array is required and cannot be empty'
                });
                return;
            }
            const options = {
                quality: quality || 85,
                format: format || 'jpeg',
                progressive: progressive !== false
            };
            const result = await ImageProcessingService_1.default.batchOptimizeImages(file_ids, options);
            res.status(200).json({
                status: 'success',
                data: {
                    ...result,
                    totalSavingsFormatted: this.formatBytes(result.totalSavings)
                },
                message: `Optimized ${result.processed} images successfully${result.failed > 0 ? `, ${result.failed} failed` : ''}`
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
     * /api/batch/generate-thumbnails:
     *   post:
     *     summary: Generate thumbnails for multiple images
     *     tags: [BatchOperations]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_ids
     *             properties:
     *               file_ids:
     *                 type: array
     *                 items:
     *                   type: integer
     *                 description: Array of image file IDs
     *                 example: [1, 2, 3]
     *               sizes:
     *                 type: array
     *                 items:
     *                   type: object
     *                   properties:
     *                     width:
     *                       type: integer
     *                     height:
     *                       type: integer
     *                     suffix:
     *                       type: string
     *                 description: Custom thumbnail sizes
     *                 example: [{"width": 150, "height": 150, "suffix": "thumb"}]
     *     responses:
     *       200:
     *         description: Thumbnail generation completed
     */
    async generateThumbnails(req, res) {
        try {
            const { file_ids, sizes } = req.body;
            if (!file_ids || !Array.isArray(file_ids) || file_ids.length === 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'file_ids array is required and cannot be empty'
                });
                return;
            }
            const results = [];
            const errors = [];
            for (const fileId of file_ids) {
                try {
                    const result = await ImageProcessingService_1.default.generateThumbnails(fileId, sizes);
                    results.push({
                        fileId,
                        thumbnails: result.thumbnails,
                        errors: result.errors
                    });
                }
                catch (error) {
                    errors.push({
                        fileId,
                        error: error.message
                    });
                }
            }
            const totalThumbnails = results.reduce((sum, r) => sum + r.thumbnails.length, 0);
            const totalErrors = results.reduce((sum, r) => sum + r.errors.length, 0) + errors.length;
            res.status(200).json({
                status: 'success',
                data: {
                    processed: results.length,
                    failed: errors.length,
                    totalThumbnails,
                    totalErrors,
                    results,
                    errors
                },
                message: `Generated ${totalThumbnails} thumbnails for ${results.length} images`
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
     * /api/batch/duplicate-files:
     *   post:
     *     summary: Duplicate multiple files
     *     tags: [BatchOperations]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - file_ids
     *             properties:
     *               file_ids:
     *                 type: array
     *                 items:
     *                   type: integer
     *                 description: Array of file IDs to duplicate
     *                 example: [1, 2, 3]
     *               name_prefix:
     *                 type: string
     *                 description: Prefix for duplicated file names
     *                 example: "copy_of_"
     *     responses:
     *       200:
     *         description: Batch duplication completed
     */
    async duplicateFiles(req, res) {
        try {
            const { file_ids, name_prefix } = req.body;
            if (!file_ids || !Array.isArray(file_ids) || file_ids.length === 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'file_ids array is required and cannot be empty'
                });
                return;
            }
            const results = [];
            const errors = [];
            for (const fileId of file_ids) {
                try {
                    const duplicatedFile = await MediaFileService_1.default.duplicateFile(fileId, name_prefix ? `${name_prefix}${fileId}` : undefined);
                    if (duplicatedFile) {
                        results.push(duplicatedFile);
                    }
                }
                catch (error) {
                    errors.push({
                        fileId,
                        error: error.message
                    });
                }
            }
            res.status(200).json({
                status: 'success',
                data: {
                    duplicated: results,
                    success: results.length,
                    failed: errors.length,
                    errors
                },
                message: `Duplicated ${results.length} files successfully${errors.length > 0 ? `, ${errors.length} failed` : ''}`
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
     * /api/batch/cleanup-orphaned:
     *   post:
     *     summary: Clean up orphaned files
     *     tags: [BatchOperations]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - confirm
     *             properties:
     *               confirm:
     *                 type: boolean
     *                 description: Confirmation flag
     *                 example: true
     *               dry_run:
     *                 type: boolean
     *                 description: Only show what would be deleted
     *                 example: false
     *     responses:
     *       200:
     *         description: Cleanup operation completed
     */
    async cleanupOrphanedFiles(req, res) {
        try {
            const { confirm, dry_run } = req.body;
            if (!confirm) {
                res.status(400).json({
                    status: 'error',
                    message: 'confirm flag must be true to perform cleanup'
                });
                return;
            }
            if (dry_run) {
                // TODO: Implement dry run functionality
                res.status(200).json({
                    status: 'success',
                    data: {
                        message: 'Dry run functionality not yet implemented'
                    }
                });
                return;
            }
            const result = await MediaFileService_1.default.cleanupOrphanedFiles();
            res.status(200).json({
                status: 'success',
                data: result,
                message: `Cleaned up ${result.deletedFiles} orphaned files${result.errors.length > 0 ? ` with ${result.errors.length} errors` : ''}`
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
    // Helper method to format bytes
    formatBytes(bytes) {
        if (bytes === 0)
            return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}
exports.default = new BatchOperationsController();
