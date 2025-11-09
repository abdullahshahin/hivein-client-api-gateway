"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sharp_1 = __importDefault(require("sharp"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const models_1 = require("../models");
class ImageProcessingService {
    constructor() {
        this.defaultThumbnailSizes = [
            { width: 150, height: 150, suffix: '150x150' },
            { width: 300, height: 300, suffix: '300x300' },
            { width: 600, height: 600, suffix: '600x600' },
            { width: 720, height: 720, suffix: '720x720' }
        ];
        this.supportedFormats = ['jpeg', 'jpg', 'png', 'gif', 'webp', 'tiff', 'svg'];
    }
    /**
     * Generate thumbnails for an image file
     */
    async generateThumbnails(mediaFileId, sizes) {
        const result = {
            thumbnails: [],
            errors: []
        };
        try {
            const mediaFile = await models_1.MediaFile.findByPk(mediaFileId);
            if (!mediaFile) {
                throw new Error('Media file not found');
            }
            // Check if file is an image
            if (!this.isImageFile(mediaFile.mime_type)) {
                throw new Error('File is not an image');
            }
            const mediaFilePlain = mediaFile.get({ plain: true });
            const inputPath = this.extractFilePathFromUrl(mediaFilePlain.url);
            if (!inputPath || !fs_1.default.existsSync(inputPath)) {
                throw new Error('Physical file not found');
            }
            const thumbnailSizes = sizes || this.defaultThumbnailSizes;
            for (const size of thumbnailSizes) {
                try {
                    const outputPath = this.generateThumbnailPath(inputPath, size.suffix);
                    // Ensure output directory exists
                    fs_1.default.mkdirSync(path_1.default.dirname(outputPath), { recursive: true });
                    // Generate thumbnail
                    let thumb = (0, sharp_1.default)(inputPath)
                        .resize(size.width, size.height, {
                        fit: 'cover',
                        position: 'center'
                    });
                    switch (mediaFilePlain.mime_type) {
                        case 'image/jpeg':
                        case 'image/jpg':
                            thumb = thumb.jpeg({ quality: 85, progressive: true });
                            break;
                        case 'image/png':
                            thumb = thumb.png({ compressionLevel: 9 });
                            break;
                        case 'image/webp':
                            thumb = thumb.webp({ quality: 85 });
                            break;
                        case 'image/avif':
                            thumb = thumb.avif({ quality: 50 });
                            break;
                        case 'image/tiff':
                            thumb = thumb.tiff({ quality: 85 });
                            break;
                        default:
                            thumb = thumb.jpeg({ quality: 85, progressive: true });
                            break;
                    }
                    ;
                    await thumb.toFile(outputPath);
                    const url = this.generatePublicUrl(outputPath);
                    result.thumbnails.push({
                        size: `${size.width}x${size.height}`,
                        path: outputPath,
                        url: url
                    });
                }
                catch (error) {
                    result.errors.push(`Failed to generate ${size.suffix} thumbnail: ${error.message}`);
                }
            }
        }
        catch (error) {
            result.errors.push(`Thumbnail generation failed: ${error.message}`);
        }
        return result;
    }
    /**
     * Optimize an image file
     */
    async optimizeImage(mediaFileId, options = {}) {
        const mediaFile = await models_1.MediaFile.findByPk(mediaFileId);
        if (!mediaFile) {
            throw new Error('Media file not found');
        }
        if (!this.isImageFile(mediaFile.mime_type)) {
            throw new Error('File is not an image');
        }
        const inputPath = this.extractFilePathFromUrl(mediaFile.url);
        if (!inputPath || !fs_1.default.existsSync(inputPath)) {
            throw new Error('Physical file not found');
        }
        const originalSize = fs_1.default.statSync(inputPath).size;
        const outputPath = this.generateOptimizedPath(inputPath);
        // Default optimization settings
        const { quality = 85, format = 'jpeg', progressive = true, stripMetadata = true } = options;
        try {
            let sharpInstance = (0, sharp_1.default)(inputPath);
            if (stripMetadata) {
                sharpInstance = sharpInstance.withMetadata();
            }
            // Apply format-specific optimizations
            switch (format) {
                case 'jpeg':
                    sharpInstance = sharpInstance.jpeg({
                        quality,
                        progressive,
                        mozjpeg: true
                    });
                    break;
                case 'png':
                    sharpInstance = sharpInstance.png({
                        compressionLevel: 9,
                        progressive
                    });
                    break;
                case 'webp':
                    sharpInstance = sharpInstance.webp({
                        quality,
                        effort: 6
                    });
                    break;
            }
            await sharpInstance.toFile(outputPath);
            const optimizedSize = fs_1.default.statSync(outputPath).size;
            const compressionRatio = ((originalSize - optimizedSize) / originalSize) * 100;
            // Update media file with optimized version
            const optimizedUrl = this.generatePublicUrl(outputPath);
            await mediaFile.update({
                url: optimizedUrl,
                size: optimizedSize,
                options: JSON.stringify({
                    ...JSON.parse(mediaFile.options || '{}'),
                    optimized: true,
                    originalSize,
                    compressionRatio: Math.round(compressionRatio * 100) / 100
                })
            });
            // Remove original file if optimization was successful
            if (inputPath !== outputPath) {
                fs_1.default.unlinkSync(inputPath);
            }
            return {
                originalSize,
                optimizedSize,
                compressionRatio,
                outputPath
            };
        }
        catch (error) {
            // Clean up output file if it was created
            if (fs_1.default.existsSync(outputPath)) {
                fs_1.default.unlinkSync(outputPath);
            }
            throw new Error(`Image optimization failed: ${error.message}`);
        }
    }
    /**
     * Resize an image to specific dimensions
     */
    async resizeImage(mediaFileId, width, height, options = {}) {
        const mediaFile = await models_1.MediaFile.findByPk(mediaFileId);
        if (!mediaFile) {
            throw new Error('Media file not found');
        }
        if (!this.isImageFile(mediaFile.mime_type)) {
            throw new Error('File is not an image');
        }
        const inputPath = this.extractFilePathFromUrl(mediaFile.url);
        if (!inputPath || !fs_1.default.existsSync(inputPath)) {
            throw new Error('Physical file not found');
        }
        const outputPath = this.generateResizedPath(inputPath, width, height);
        try {
            await (0, sharp_1.default)(inputPath)
                .resize(width, height, {
                fit: options.fit || 'cover',
                position: options.position || 'center',
                background: options.background || { r: 255, g: 255, b: 255, alpha: 1 }
            })
                .jpeg({ quality: 85, progressive: true })
                .toFile(outputPath);
            return this.generatePublicUrl(outputPath);
        }
        catch (error) {
            throw new Error(`Image resize failed: ${error.message}`);
        }
    }
    /**
     * Convert image to different format
     */
    async convertFormat(mediaFileId, targetFormat, quality = 85) {
        const mediaFile = await models_1.MediaFile.findByPk(mediaFileId);
        if (!mediaFile) {
            throw new Error('Media file not found');
        }
        if (!this.isImageFile(mediaFile.mime_type)) {
            throw new Error('File is not an image');
        }
        const inputPath = this.extractFilePathFromUrl(mediaFile.url);
        if (!inputPath || !fs_1.default.existsSync(inputPath)) {
            throw new Error('Physical file not found');
        }
        const outputPath = this.generateConvertedPath(inputPath, targetFormat);
        try {
            let sharpInstance = (0, sharp_1.default)(inputPath);
            switch (targetFormat) {
                case 'jpeg':
                    sharpInstance = sharpInstance.jpeg({ quality, progressive: true });
                    break;
                case 'png':
                    sharpInstance = sharpInstance.png({ compressionLevel: 9 });
                    break;
                case 'webp':
                    sharpInstance = sharpInstance.webp({ quality, effort: 6 });
                    break;
            }
            await sharpInstance.toFile(outputPath);
            const newSize = fs_1.default.statSync(outputPath).size;
            const newMimeType = `image/${targetFormat}`;
            const newUrl = this.generatePublicUrl(outputPath);
            // Update media file record
            await mediaFile.update({
                url: newUrl,
                size: newSize,
                mime_type: newMimeType,
                name: path_1.default.basename(outputPath)
            });
            return newUrl;
        }
        catch (error) {
            throw new Error(`Format conversion failed: ${error.message}`);
        }
    }
    /**
     * Get image metadata
     */
    async getImageMetadata(mediaFileId) {
        const mediaFile = await models_1.MediaFile.findByPk(mediaFileId);
        if (!mediaFile) {
            throw new Error('Media file not found');
        }
        if (!this.isImageFile(mediaFile.mime_type)) {
            throw new Error('File is not an image');
        }
        const inputPath = this.extractFilePathFromUrl(mediaFile.url);
        if (!inputPath || !fs_1.default.existsSync(inputPath)) {
            throw new Error('Physical file not found');
        }
        try {
            const metadata = await (0, sharp_1.default)(inputPath).metadata();
            return {
                width: metadata.width || 0,
                height: metadata.height || 0,
                format: metadata.format || 'unknown',
                space: metadata.space || 'unknown',
                channels: metadata.channels || 0,
                depth: metadata.depth || 'unknown',
                density: metadata.density || 0,
                hasProfile: !!metadata.icc,
                hasAlpha: !!metadata.hasAlpha
            };
        }
        catch (error) {
            throw new Error(`Failed to get image metadata: ${error.message}`);
        }
    }
    /**
     * Batch process images
     */
    async batchOptimizeImages(mediaFileIds, options = {}) {
        const result = {
            processed: 0,
            failed: 0,
            errors: [],
            totalSavings: 0
        };
        for (const mediaFileId of mediaFileIds) {
            try {
                const optimization = await this.optimizeImage(mediaFileId, options);
                result.processed++;
                result.totalSavings += optimization.originalSize - optimization.optimizedSize;
            }
            catch (error) {
                result.failed++;
                result.errors.push({
                    id: mediaFileId,
                    error: error.message
                });
            }
        }
        return result;
    }
    // Private helper methods
    isImageFile(mimeType) {
        return mimeType.startsWith('image/') &&
            this.supportedFormats.some(format => mimeType.includes(format));
    }
    extractFilePathFromUrl(url) {
        try {
            const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
            return path_1.default.join(baseDir, url);
        }
        catch {
            return null;
        }
    }
    generateThumbnailPath(originalPath, suffix) {
        const dir = path_1.default.dirname(originalPath);
        const ext = path_1.default.extname(originalPath);
        const name = path_1.default.basename(originalPath, ext);
        return path_1.default.join(dir, `${name}-${suffix}${ext}`);
    }
    generateOptimizedPath(originalPath) {
        const dir = path_1.default.dirname(originalPath);
        const ext = path_1.default.extname(originalPath);
        const name = path_1.default.basename(originalPath, ext);
        return path_1.default.join(dir, `${name}_optimized${ext}`);
    }
    generateResizedPath(originalPath, width, height) {
        const dir = path_1.default.dirname(originalPath);
        const ext = path_1.default.extname(originalPath);
        const name = path_1.default.basename(originalPath, ext);
        return path_1.default.join(dir, 'resized', `${name}_${width}x${height}.jpg`);
    }
    generateConvertedPath(originalPath, format) {
        const dir = path_1.default.dirname(originalPath);
        const name = path_1.default.basename(originalPath, path_1.default.extname(originalPath));
        return path_1.default.join(dir, 'converted', `${name}.${format}`);
    }
    generatePublicUrl(filePath) {
        const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
        const relativePath = path_1.default.relative(baseDir, filePath);
        return `${relativePath.replace(/\\/g, '/')}`;
    }
}
exports.default = new ImageProcessingService();
