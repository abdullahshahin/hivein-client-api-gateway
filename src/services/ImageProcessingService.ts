import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { MediaFile, MediaSetting } from '../models';

interface ThumbnailSize {
  width: number;
  height: number;
  suffix: string;
}

interface ImageProcessingOptions {
  quality?: number;
  format?: 'jpeg' | 'png' | 'webp';
  progressive?: boolean;
  stripMetadata?: boolean;
}

interface OptimizationResult {
  originalSize: number;
  optimizedSize: number;
  compressionRatio: number;
  outputPath: string;
}

class ImageProcessingService {
  private readonly defaultThumbnailSizes: ThumbnailSize[] = [
    { width: 150, height: 150, suffix: '150x150' },
    { width: 300, height: 300, suffix: '300x300' },
    { width: 600, height: 600, suffix: '600x600' },
    { width: 720, height: 720, suffix: '720x720' }
  ];

  private readonly supportedFormats = ['jpeg', 'jpg', 'png', 'gif', 'webp', 'tiff', 'svg'];

  /**
   * Generate thumbnails for an image file
   */
  async generateThumbnails(
    mediaFileId: number,
    sizes?: ThumbnailSize[]
  ): Promise<{
    thumbnails: Array<{ size: string; path: string; url: string }>;
    errors: string[];
  }> {
    const result = {
      thumbnails: [] as Array<{ size: string; path: string; url: string }>,
      errors: [] as string[]
    };

    try {
      const mediaFile = await MediaFile.findByPk(mediaFileId);
      
      if (!mediaFile) {
        throw new Error('Media file not found');
      }

      // Check if file is an image
      if (!this.isImageFile(mediaFile.mime_type)) {
        throw new Error('File is not an image');
      }
      const mediaFilePlain = mediaFile.get({plain: true});

      const inputPath = this.extractFilePathFromUrl(mediaFilePlain.url);
      if (!inputPath || !fs.existsSync(inputPath)) {
        throw new Error('Physical file not found');
      }

      const thumbnailSizes = sizes || this.defaultThumbnailSizes;

      for (const size of thumbnailSizes) {
        try {
            const outputPath = this.generateThumbnailPath(inputPath, size.suffix);
          
            // Ensure output directory exists
            fs.mkdirSync(path.dirname(outputPath), { recursive: true });

            // Generate thumbnail
            let thumb = sharp(inputPath)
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
                };
                
            await thumb.toFile(outputPath);

            const url = this.generatePublicUrl(outputPath);
          
            result.thumbnails.push({
                size: `${size.width}x${size.height}`,
                path: outputPath,
                url: url
            });

        } catch (error: any) {
          result.errors.push(`Failed to generate ${size.suffix} thumbnail: ${error.message}`);
        }
      }

    } catch (error: any) {
      result.errors.push(`Thumbnail generation failed: ${error.message}`);
    }

    return result;
  }

  /**
   * Optimize an image file
   */
  async optimizeImage(
    mediaFileId: number,
    options: ImageProcessingOptions = {}
  ): Promise<OptimizationResult> {
    const mediaFile = await MediaFile.findByPk(mediaFileId);
    if (!mediaFile) {
      throw new Error('Media file not found');
    }

    if (!this.isImageFile(mediaFile.mime_type)) {
      throw new Error('File is not an image');
    }

    const inputPath = this.extractFilePathFromUrl(mediaFile.url);
    if (!inputPath || !fs.existsSync(inputPath)) {
      throw new Error('Physical file not found');
    }

    const originalSize = fs.statSync(inputPath).size;
    const outputPath = this.generateOptimizedPath(inputPath);

    // Default optimization settings
    const {
      quality = 85,
      format = 'jpeg',
      progressive = true,
      stripMetadata = true
    } = options;

    try {
      let sharpInstance = sharp(inputPath);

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

      const optimizedSize = fs.statSync(outputPath).size;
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
        fs.unlinkSync(inputPath);
      }

      return {
        originalSize,
        optimizedSize,
        compressionRatio,
        outputPath
      };

    } catch (error: any) {
      // Clean up output file if it was created
      if (fs.existsSync(outputPath)) {
        fs.unlinkSync(outputPath);
      }
      throw new Error(`Image optimization failed: ${error.message}`);
    }
  }

  /**
   * Resize an image to specific dimensions
   */
  async resizeImage(
    mediaFileId: number,
    width: number,
    height: number,
    options: {
      fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
      position?: string;
      background?: string;
    } = {}
  ): Promise<string> {
    const mediaFile = await MediaFile.findByPk(mediaFileId);
    if (!mediaFile) {
      throw new Error('Media file not found');
    }

    if (!this.isImageFile(mediaFile.mime_type)) {
      throw new Error('File is not an image');
    }

    const inputPath = this.extractFilePathFromUrl(mediaFile.url);
    if (!inputPath || !fs.existsSync(inputPath)) {
      throw new Error('Physical file not found');
    }

    const outputPath = this.generateResizedPath(inputPath, width, height);

    try {
      await sharp(inputPath)
        .resize(width, height, {
          fit: options.fit || 'cover',
          position: options.position || 'center',
          background: options.background || { r: 255, g: 255, b: 255, alpha: 1 }
        })
        .jpeg({ quality: 85, progressive: true })
        .toFile(outputPath);

      return this.generatePublicUrl(outputPath);

    } catch (error: any) {
      throw new Error(`Image resize failed: ${error.message}`);
    }
  }

  /**
   * Convert image to different format
   */
  async convertFormat(
    mediaFileId: number,
    targetFormat: 'jpeg' | 'png' | 'webp',
    quality: number = 85
  ): Promise<string> {
    const mediaFile = await MediaFile.findByPk(mediaFileId);
    if (!mediaFile) {
      throw new Error('Media file not found');
    }

    if (!this.isImageFile(mediaFile.mime_type)) {
      throw new Error('File is not an image');
    }

    const inputPath = this.extractFilePathFromUrl(mediaFile.url);
    if (!inputPath || !fs.existsSync(inputPath)) {
      throw new Error('Physical file not found');
    }

    const outputPath = this.generateConvertedPath(inputPath, targetFormat);

    try {
      let sharpInstance = sharp(inputPath);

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

      const newSize = fs.statSync(outputPath).size;
      const newMimeType = `image/${targetFormat}`;
      const newUrl = this.generatePublicUrl(outputPath);

      // Update media file record
      await mediaFile.update({
        url: newUrl,
        size: newSize,
        mime_type: newMimeType,
        name: path.basename(outputPath)
      });

      return newUrl;

    } catch (error: any) {
      throw new Error(`Format conversion failed: ${error.message}`);
    }
  }

  /**
   * Get image metadata
   */
  async getImageMetadata(mediaFileId: number): Promise<{
    width: number;
    height: number;
    format: string;
    space: string;
    channels: number;
    depth: string;
    density: number;
    hasProfile: boolean;
    hasAlpha: boolean;
  }> {
    const mediaFile = await MediaFile.findByPk(mediaFileId);
    if (!mediaFile) {
      throw new Error('Media file not found');
    }

    if (!this.isImageFile(mediaFile.mime_type)) {
      throw new Error('File is not an image');
    }

    const inputPath = this.extractFilePathFromUrl(mediaFile.url);
    if (!inputPath || !fs.existsSync(inputPath)) {
      throw new Error('Physical file not found');
    }

    try {
      const metadata = await sharp(inputPath).metadata();
      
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

    } catch (error: any) {
      throw new Error(`Failed to get image metadata: ${error.message}`);
    }
  }

  /**
   * Batch process images
   */
  async batchOptimizeImages(
    mediaFileIds: number[],
    options: ImageProcessingOptions = {}
  ): Promise<{
    processed: number;
    failed: number;
    errors: Array<{ id: number; error: string }>;
    totalSavings: number;
  }> {
    const result = {
      processed: 0,
      failed: 0,
      errors: [] as Array<{ id: number; error: string }>,
      totalSavings: 0
    };

    for (const mediaFileId of mediaFileIds) {
      try {
        const optimization = await this.optimizeImage(mediaFileId, options);
        result.processed++;
        result.totalSavings += optimization.originalSize - optimization.optimizedSize;
      } catch (error: any) {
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
  private isImageFile(mimeType: string): boolean {
    return mimeType.startsWith('image/') && 
           this.supportedFormats.some(format => mimeType.includes(format));
  }

  private extractFilePathFromUrl(url: string): string | null {
    try {
      const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
      return path.join(baseDir, url);
    } catch {
      return null;
    }
  }

  private generateThumbnailPath(originalPath: string, suffix: string): string {
    const dir = path.dirname(originalPath);
    const ext = path.extname(originalPath);
    const name = path.basename(originalPath, ext);
    return path.join(dir, `${name}-${suffix}${ext}`);
  }

  private generateOptimizedPath(originalPath: string): string {
    const dir = path.dirname(originalPath);
    const ext = path.extname(originalPath);
    const name = path.basename(originalPath, ext);
    return path.join(dir, `${name}_optimized${ext}`);
  }

  private generateResizedPath(originalPath: string, width: number, height: number): string {
    const dir = path.dirname(originalPath);
    const ext = path.extname(originalPath);
    const name = path.basename(originalPath, ext);
    return path.join(dir, 'resized', `${name}_${width}x${height}.jpg`);
  }

  private generateConvertedPath(originalPath: string, format: string): string {
    const dir = path.dirname(originalPath);
    const name = path.basename(originalPath, path.extname(originalPath));
    return path.join(dir, 'converted', `${name}.${format}`);
  }

  private generatePublicUrl(filePath: string): string {
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const relativePath = path.relative(baseDir, filePath);
    return `${relativePath.replace(/\\/g, '/')}`;
  }
}

export default new ImageProcessingService();