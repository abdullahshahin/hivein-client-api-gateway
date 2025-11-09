"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const ImageProcessingService_1 = __importDefault(require("./ImageProcessingService"));
const sequelize_1 = require("sequelize");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
class MediaFileService {
    async getAllFiles(options) {
        const { page = 1, limit = 20, filter = {} } = options || {};
        const files = await models_1.MediaFile.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'folder',
                    attributes: ['id', 'name', 'slug'],
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return files.map(file => file.get({ plain: true }));
    }
    async getFileById(id) {
        const file = await models_1.MediaFile.findByPk(id, {
            attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'folder',
                    attributes: ['id', 'name', 'slug'],
                    required: false
                },
                {
                    model: models_1.MediaSetting,
                    as: 'settings',
                    attributes: ['id', 'key', 'value'],
                    required: false
                }
            ]
        });
        if (!file)
            return null;
        return file.get({ plain: true });
    }
    async getFilesByFolder(folderId) {
        const files = await models_1.MediaFile.findAll({
            where: { folder_id: folderId },
            attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
            order: [['created_at', 'DESC']]
        });
        return files.map(file => file.get({ plain: true }));
    }
    async getFilesByUser(userId) {
        const files = await models_1.MediaFile.findAll({
            where: { user_id: userId },
            attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'folder',
                    attributes: ['id', 'name', 'slug'],
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return files.map(file => file.get({ plain: true }));
    }
    async createFile(data) {
        const file = await models_1.MediaFile.create(data);
        const result = file.get({ plain: true });
        await ImageProcessingService_1.default.generateThumbnails(result.id);
        delete result.created_at;
        delete result.updated_at;
        delete result.deleted_at;
        return result;
    }
    async updateFile(id, data) {
        const file = await models_1.MediaFile.findByPk(id);
        if (!file)
            return null;
        await file.update(data);
        const result = file.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        delete result.deleted_at;
        return result;
    }
    async deleteFile(id) {
        const file = await models_1.MediaFile.findByPk(id);
        if (!file)
            return false;
        // Get file path for physical deletion
        const filePath = this.extractFilePathFromUrl(file.url);
        // Delete associated settings
        await models_1.MediaSetting.destroy({
            where: { media_id: id }
        });
        // Delete database record
        await file.destroy();
        // Delete physical file
        try {
            if (filePath && fs_1.default.existsSync(filePath)) {
                fs_1.default.unlinkSync(filePath);
            }
        }
        catch (error) {
            console.error('Failed to delete physical file:', error);
            // Don't fail the operation if physical file deletion fails
        }
        return true;
    }
    async moveFile(id, newFolderId) {
        const file = await models_1.MediaFile.findByPk(id);
        if (!file)
            return null;
        const oldPath = this.extractFilePathFromUrl(file.url);
        const newPath = await this.generateNewFilePath(file.user_id, newFolderId, file.name);
        try {
            // Move physical file
            if (oldPath && fs_1.default.existsSync(oldPath)) {
                // Ensure destination directory exists
                fs_1.default.mkdirSync(path_1.default.dirname(newPath), { recursive: true });
                fs_1.default.renameSync(oldPath, newPath);
            }
            // Update database record
            const newUrl = this.generatePublicUrl(newPath);
            await file.update({
                folder_id: newFolderId,
                url: newUrl
            });
            const result = file.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            delete result.deleted_at;
            return result;
        }
        catch (error) {
            console.error('Failed to move file:', error);
            throw new Error('Failed to move file');
        }
    }
    async bulkMoveFiles(fileIds, newFolderId) {
        const result = {
            success: 0,
            failed: 0,
            errors: []
        };
        for (const fileId of fileIds) {
            try {
                await this.moveFile(fileId, newFolderId);
                result.success++;
            }
            catch (error) {
                result.failed++;
                result.errors.push({
                    id: fileId,
                    error: error.message
                });
            }
        }
        return result;
    }
    async bulkDeleteFiles(fileIds) {
        const result = {
            success: 0,
            failed: 0,
            errors: []
        };
        for (const fileId of fileIds) {
            try {
                await this.deleteFile(fileId);
                result.success++;
            }
            catch (error) {
                result.failed++;
                result.errors.push({
                    id: fileId,
                    error: error.message
                });
            }
        }
        return result;
    }
    async duplicateFile(id, newName) {
        const originalFile = await models_1.MediaFile.findByPk(id);
        if (!originalFile)
            return null;
        const originalPath = this.extractFilePathFromUrl(originalFile.url);
        const duplicateName = newName || `copy_of_${originalFile.name}`;
        const duplicatePath = await this.generateNewFilePath(originalFile.user_id, originalFile.folder_id, duplicateName);
        try {
            // Copy physical file
            if (originalPath && fs_1.default.existsSync(originalPath)) {
                fs_1.default.mkdirSync(path_1.default.dirname(duplicatePath), { recursive: true });
                fs_1.default.copyFileSync(originalPath, duplicatePath);
            }
            // Create database record
            const duplicateUrl = this.generatePublicUrl(duplicatePath);
            const duplicateFile = await models_1.MediaFile.create({
                user_id: originalFile.user_id,
                name: duplicateName,
                alt: originalFile.alt ? `Copy of ${originalFile.alt}` : null,
                folder_id: originalFile.folder_id,
                mime_type: originalFile.mime_type,
                size: originalFile.size,
                url: duplicateUrl,
                options: originalFile.options
            });
            const result = duplicateFile.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            delete result.deleted_at;
            return result;
        }
        catch (error) {
            console.error('Failed to duplicate file:', error);
            throw new Error('Failed to duplicate file');
        }
    }
    async getFileStats(userId) {
        const whereClause = userId ? { user_id: userId } : {};
        const files = await models_1.MediaFile.findAll({
            where: whereClause,
            attributes: ['mime_type', 'size'],
            raw: true
        });
        const stats = {
            totalFiles: files.length,
            totalSize: 0,
            filesByType: {},
            sizeByType: {}
        };
        files.forEach(file => {
            const type = file.mime_type.split('/')[0]; // Extract main type (image, video, etc.)
            stats.totalSize += file.size;
            stats.filesByType[type] = (stats.filesByType[type] || 0) + 1;
            stats.sizeByType[type] = (stats.sizeByType[type] || 0) + file.size;
        });
        return stats;
    }
    async cleanupOrphanedFiles() {
        const result = {
            deletedFiles: 0,
            errors: []
        };
        try {
            const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
            const files = await models_1.MediaFile.findAll({
                attributes: ['id', 'url'],
                raw: true
            });
            const existingUrls = new Set(files.map(f => f.url));
            // Recursively find all files in upload directory
            const findFiles = (dir) => {
                const items = fs_1.default.readdirSync(dir);
                let files = [];
                items.forEach(item => {
                    const fullPath = path_1.default.join(dir, item);
                    const stat = fs_1.default.statSync(fullPath);
                    if (stat.isDirectory()) {
                        files = files.concat(findFiles(fullPath));
                    }
                    else {
                        files.push(fullPath);
                    }
                });
                return files;
            };
            const physicalFiles = findFiles(baseDir);
            for (const physicalFile of physicalFiles) {
                const relativePath = path_1.default.relative(baseDir, physicalFile);
                const publicUrl = this.generatePublicUrl(physicalFile);
                if (!existingUrls.has(publicUrl)) {
                    try {
                        fs_1.default.unlinkSync(physicalFile);
                        result.deletedFiles++;
                    }
                    catch (error) {
                        result.errors.push(`Failed to delete ${physicalFile}: ${error.message}`);
                    }
                }
            }
        }
        catch (error) {
            result.errors.push(`Cleanup failed: ${error.message}`);
        }
        return result;
    }
    async searchFiles(query) {
        const files = await models_1.MediaFile.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { alt: { [sequelize_1.Op.like]: `%${query}%` } },
                    { mime_type: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'folder',
                    attributes: ['id', 'name', 'slug'],
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return files.map(file => file.get({ plain: true }));
    }
    async getFilesByMimeType(mimeType) {
        const files = await models_1.MediaFile.findAll({
            where: { mime_type: { [sequelize_1.Op.like]: `${mimeType}%` } },
            attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
            order: [['created_at', 'DESC']]
        });
        return files.map(file => file.get({ plain: true }));
    }
    // Helper methods
    extractFilePathFromUrl(url) {
        try {
            const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
            const urlPath = new URL(url).pathname;
            const relativePath = urlPath.replace('/uploads/', '');
            return path_1.default.join(baseDir, relativePath);
        }
        catch {
            return null;
        }
    }
    async generateNewFilePath(userId, folderId, filename) {
        const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
        const userDir = path_1.default.join(baseDir, 'users', userId.toString());
        const folderDir = path_1.default.join(userDir, 'folders', folderId.toString());
        // Generate unique filename
        const ext = path_1.default.extname(filename);
        const name = path_1.default.basename(filename, ext);
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 8);
        const uniqueFilename = `${name}_${timestamp}_${random}${ext}`;
        return path_1.default.join(folderDir, uniqueFilename);
    }
    generatePublicUrl(filePath) {
        const parts = filePath.split("/");
        console.log(parts);
        return parts[parts.length - 1];
    }
}
exports.default = new MediaFileService();
