import { MediaFile, MediaFolder, MediaSetting } from '../models';
import { MediaFileAttributes, MediaFileCreationAttributes } from '../models/MediaFile';
import ImageProcessingService from './ImageProcessingService';
import {QueryOptions, MediaFileResponse} from '../types'

import { Op } from 'sequelize';
import fs from 'fs';
import path from 'path';

interface BulkOperationResult {
  success: number;
  failed: number;
  errors: Array<{ id: number; error: string }>;
}

class MediaFileService {
  async getAllFiles(options?: QueryOptions): Promise<MediaFileResponse[]> {
    const { page = 1, limit = 20, filter = {} } = options || {};
    
    const files = await MediaFile.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
      include: [
        {
          model: MediaFolder,
          as: 'folder',
          attributes: ['id', 'name', 'slug'],
          required: false
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return files.map(file => file.get({ plain: true }));
  }

  async getFileById(id: number): Promise<MediaFileResponse | null> {
    const file = await MediaFile.findByPk(id, {
      attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
      include: [
        {
          model: MediaFolder,
          as: 'folder',
          attributes: ['id', 'name', 'slug'],
          required: false
        },
        {
          model: MediaSetting,
          as: 'settings',
          attributes: ['id', 'key', 'value'],
          required: false
        }
      ]
    });

    if (!file) return null;
    
    return file.get({ plain: true });
  }

  async getFilesByFolder(folderId: number): Promise<MediaFileResponse[]> {
    const files = await MediaFile.findAll({
      where: { folder_id: folderId },
      attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
      order: [['created_at', 'DESC']]
    });

    return files.map(file => file.get({ plain: true }));
  }

  async getFilesByUser(userId: number): Promise<MediaFileResponse[]> {
    const files = await MediaFile.findAll({
      where: { user_id: userId },
      attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
      include: [
        {
          model: MediaFolder,
          as: 'folder',
          attributes: ['id', 'name', 'slug'],
          required: false
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return files.map(file => file.get({ plain: true }));
  }

  async createFile(data: MediaFileCreationAttributes): Promise<MediaFileResponse> {
    const file = await MediaFile.create(data);
    
    const result = file.get({ plain: true });
    await ImageProcessingService.generateThumbnails(result.id);

    delete result.created_at;
    delete result.updated_at;
    delete result.deleted_at;
    
    return result;
  }

  async updateFile(id: number, data: Partial<MediaFileAttributes>): Promise<MediaFileResponse | null> {
    const file = await MediaFile.findByPk(id);
    
    if (!file) return null;
    
    await file.update(data);
    
    const result = file.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    delete result.deleted_at;
    
    return result;
  }

  async deleteFile(id: number): Promise<boolean> {
    const file = await MediaFile.findByPk(id);
    
    if (!file) return false;
    
    // Get file path for physical deletion
    const filePath = this.extractFilePathFromUrl(file.url);
    
    // Delete associated settings
    await MediaSetting.destroy({
      where: { media_id: id }
    });
    
    // Delete database record
    await file.destroy();
    
    // Delete physical file
    try {
      if (filePath && fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      console.error('Failed to delete physical file:', error);
      // Don't fail the operation if physical file deletion fails
    }
    
    return true;
  }

  async moveFile(id: number, newFolderId: number): Promise<MediaFileResponse | null> {
    const file = await MediaFile.findByPk(id);
    
    if (!file) return null;
    
    const oldPath = this.extractFilePathFromUrl(file.url);
    const newPath = await this.generateNewFilePath(file.user_id, newFolderId, file.name);
    
    try {
      // Move physical file
      if (oldPath && fs.existsSync(oldPath)) {
        // Ensure destination directory exists
        fs.mkdirSync(path.dirname(newPath), { recursive: true });
        fs.renameSync(oldPath, newPath);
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
    } catch (error) {
      console.error('Failed to move file:', error);
      throw new Error('Failed to move file');
    }
  }

  async bulkMoveFiles(fileIds: number[], newFolderId: number): Promise<BulkOperationResult> {
    const result: BulkOperationResult = {
      success: 0,
      failed: 0,
      errors: []
    };

    for (const fileId of fileIds) {
      try {
        await this.moveFile(fileId, newFolderId);
        result.success++;
      } catch (error: any) {
        result.failed++;
        result.errors.push({
          id: fileId,
          error: error.message
        });
      }
    }

    return result;
  }

  async bulkDeleteFiles(fileIds: number[]): Promise<BulkOperationResult> {
    const result: BulkOperationResult = {
      success: 0,
      failed: 0,
      errors: []
    };

    for (const fileId of fileIds) {
      try {
        await this.deleteFile(fileId);
        result.success++;
      } catch (error: any) {
        result.failed++;
        result.errors.push({
          id: fileId,
          error: error.message
        });
      }
    }

    return result;
  }

  async duplicateFile(id: number, newName?: string): Promise<MediaFileResponse | null> {
    const originalFile = await MediaFile.findByPk(id);
    
    if (!originalFile) return null;
    
    const originalPath = this.extractFilePathFromUrl(originalFile.url);
    const duplicateName = newName || `copy_of_${originalFile.name}`;
    const duplicatePath = await this.generateNewFilePath(
      originalFile.user_id, 
      originalFile.folder_id, 
      duplicateName
    );
    
    try {
      // Copy physical file
      if (originalPath && fs.existsSync(originalPath)) {
        fs.mkdirSync(path.dirname(duplicatePath), { recursive: true });
        fs.copyFileSync(originalPath, duplicatePath);
      }
      
      // Create database record
      const duplicateUrl = this.generatePublicUrl(duplicatePath);
      const duplicateFile = await MediaFile.create({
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
    } catch (error) {
      console.error('Failed to duplicate file:', error);
      throw new Error('Failed to duplicate file');
    }
  }

  async getFileStats(userId?: number): Promise<{
    totalFiles: number;
    totalSize: number;
    filesByType: Record<string, number>;
    sizeByType: Record<string, number>;
  }> {
    const whereClause = userId ? { user_id: userId } : {};
    
    const files = await MediaFile.findAll({
      where: whereClause,
      attributes: ['mime_type', 'size'],
      raw: true
    });

    const stats = {
      totalFiles: files.length,
      totalSize: 0,
      filesByType: {} as Record<string, number>,
      sizeByType: {} as Record<string, number>
    };

    files.forEach(file => {
      const type = file.mime_type.split('/')[0]; // Extract main type (image, video, etc.)
      
      stats.totalSize += file.size;
      stats.filesByType[type] = (stats.filesByType[type] || 0) + 1;
      stats.sizeByType[type] = (stats.sizeByType[type] || 0) + file.size;
    });

    return stats;
  }

  async cleanupOrphanedFiles(): Promise<{
    deletedFiles: number;
    errors: string[];
  }> {
    const result = {
      deletedFiles: 0,
      errors: [] as string[]
    };

    try {
      const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
      const files = await MediaFile.findAll({
        attributes: ['id', 'url'],
        raw: true
      });

      const existingUrls = new Set(files.map(f => f.url));

      // Recursively find all files in upload directory
      const findFiles = (dir: string): string[] => {
        const items = fs.readdirSync(dir);
        let files: string[] = [];

        items.forEach(item => {
          const fullPath = path.join(dir, item);
          const stat = fs.statSync(fullPath);

          if (stat.isDirectory()) {
            files = files.concat(findFiles(fullPath));
          } else {
            files.push(fullPath);
          }
        });

        return files;
      };

      const physicalFiles = findFiles(baseDir);

      for (const physicalFile of physicalFiles) {
        const relativePath = path.relative(baseDir, physicalFile);
        const publicUrl = this.generatePublicUrl(physicalFile);

        if (!existingUrls.has(publicUrl)) {
          try {
            fs.unlinkSync(physicalFile);
            result.deletedFiles++;
          } catch (error: any) {
            result.errors.push(`Failed to delete ${physicalFile}: ${error.message}`);
          }
        }
      }
    } catch (error: any) {
      result.errors.push(`Cleanup failed: ${error.message}`);
    }

    return result;
  }

  async searchFiles(query: string): Promise<MediaFileResponse[]> {
    const files = await MediaFile.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { alt: { [Op.like]: `%${query}%` } },
          { mime_type: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
      include: [
        {
          model: MediaFolder,
          as: 'folder',
          attributes: ['id', 'name', 'slug'],
          required: false
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return files.map(file => file.get({ plain: true }));
  }

  async getFilesByMimeType(mimeType: string): Promise<MediaFileResponse[]> {
    const files = await MediaFile.findAll({
      where: { mime_type: { [Op.like]: `${mimeType}%` } },
      attributes: ['id', 'user_id', 'name', 'alt', 'folder_id', 'mime_type', 'size', 'url', 'options'],
      order: [['created_at', 'DESC']]
    });

    return files.map(file => file.get({ plain: true }));
  }

  // Helper methods
  private extractFilePathFromUrl(url: string): string | null {
    try {
      const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
      const urlPath = new URL(url).pathname;
      const relativePath = urlPath.replace('/uploads/', '');
      return path.join(baseDir, relativePath);
    } catch {
      return null;
    }
  }

  private async generateNewFilePath(userId: number, folderId: number, filename: string): Promise<string> {
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const userDir = path.join(baseDir, 'users', userId.toString());
    const folderDir = path.join(userDir, 'folders', folderId.toString());
    
    // Generate unique filename
    const ext = path.extname(filename);
    const name = path.basename(filename, ext);
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    const uniqueFilename = `${name}_${timestamp}_${random}${ext}`;
    
    return path.join(folderDir, uniqueFilename);
  }

  private generatePublicUrl(filePath: string): string {
    const parts = filePath.split("/");
    console.log(parts);
    return parts[parts.length - 1];
  }
}

export default new MediaFileService();