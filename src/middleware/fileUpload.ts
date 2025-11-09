import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { Request } from 'express';
import crypto from 'crypto';
import MediaFolderService from '../services/MediaFolderService';

// Temporary storage configuration - save to temp directory first
const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb: Function) => {
    // Always save to temp directory first
    const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
    const tempDir = path.join(baseDir, 'temp');
    
    // Ensure temp directory exists
    fs.mkdirSync(tempDir, { recursive: true });
    
    cb(null, tempDir);
  },
  filename: (req: Request, file: Express.Multer.File, cb: Function) => {
    // Generate unique temporary filename
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    const timestamp = Date.now();
    const random = crypto.randomBytes(6).toString('hex');
    const tempName = `temp_${timestamp}_${random}_${name}${ext}`;
    
    cb(null, tempName);
  }
});

// File filter for security
const fileFilter = (req: Request, file: Express.Multer.File, cb: Function) => {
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

  const fileExt = path.extname(file.originalname).toLowerCase();
  
  if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(fileExt)) {
    cb(null, true);
  } else {
    cb(new Error(`File type not allowed. Allowed types: ${allowedMimeTypes.join(', ')}`), false);
  }
};

// Multer configuration
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '50000000'), // 50MB default
    files: parseInt(process.env.MAX_FILES_PER_REQUEST || '10') // 10 files max per request
  }
});

// Function to move file from temp to final location
export const moveFileToFinalLocation = async (
  tempFilePath: string, 
  originalName: string, 
  folderId: string | number
): Promise<{
  filename: string;
  path: string;
  url: string;
}> => {
  const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
  let finalDir: string;

  // Handle root folder (folder_id = 0 or '0')
  if (folderId === 0 || folderId === '0' || !folderId) {
    finalDir = baseDir;
  } else {
    // Get folder info from database
    const folder = await MediaFolderService.getFolderById(Number(folderId));
    
    if (!folder || !folder.fullPath) {
      throw new Error(`Folder with ID ${folderId} doesn't exist or has no name`);
    }
    
    // Create directory based on folder name
    finalDir = path.join(baseDir, folder.fullPath);
  }
  
  // Ensure final directory exists
  fs.mkdirSync(finalDir, { recursive: true });
  
  // Generate final filename
  const ext = path.extname(originalName);
  const name = path.basename(originalName, ext);
  const timestamp = Date.now();
  const random = crypto.randomBytes(6).toString('hex');
  const finalFilename = `${name}_${timestamp}_${random}${ext}`;
  
  const finalPath = path.join(finalDir, finalFilename);
  
  // Move file from temp to final location
  fs.renameSync(tempFilePath, finalPath);
  
  return {
    filename: finalFilename,
    path: finalPath,
    url: generateFileUrl(finalPath)
  };
};

// Middleware functions
export const uploadSingle = upload.single('file');
export const uploadMultiple = upload.array('files', 10);
export const uploadFields = upload.fields([
  { name: 'file', maxCount: 1 },
  { name: 'files', maxCount: 10 }
]);

// Process uploaded files middleware - move from temp to final location
export const processUploadedFiles = async (req: Request, res: any, next: Function) => {
  try {
    const { folder_id } = req.body;
    // Validate folder_id if provided (and not root)
    if (folder_id && folder_id !== 0 && folder_id !== '0') {
      const folder = await MediaFolderService.getFolderById(Number(folder_id));
      if (!folder) {
        // Clean up temp files before returning error
        if (req.file && fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
        if (req.files && Array.isArray(req.files)) {
          req.files.forEach(file => {
            if (fs.existsSync(file.path)) {
              fs.unlinkSync(file.path);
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
        const movedFile = await moveFileToFinalLocation(
          req.file.path, 
          req.file.originalname, 
          folder_id || 0
        );
        
        // Update file info
        req.file.filename = movedFile.filename;
        req.file.path = movedFile.path;
        (req.file as any).url = movedFile.url;
      } catch (error: any) {
        // Clean up temp file on error
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
        
        return res.status(400).json({
          status: 'error',
          message: `Failed to move file: ${error.message}`
        });
      }
    }

    // Process multiple files
    if (req.files && Array.isArray(req.files)) {
      const errors: string[] = [];
      const successfulFiles: Express.Multer.File[] = [];
      
      for (const file of req.files) {
        try {
          const movedFile = await moveFileToFinalLocation(
            file.path, 
            file.originalname, 
            folder_id || 0
          );
          
          // Update file info
          file.filename = movedFile.filename;
          file.path = movedFile.path;
          (file as any).url = movedFile.url;
          
          successfulFiles.push(file);
        } catch (error: any) {
          // Clean up temp file on error
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
          
          errors.push(`File ${file.originalname}: ${error.message}`);
        }
      }
      
      // Update req.files to only include successful files
      req.files = successfulFiles;
      
      // If there were errors but some files succeeded, include error info
      if (errors.length > 0) {
        (req as any).fileErrors = errors;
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
  } catch (error: any) {
    // Clean up any temp files on unexpected error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    if (req.files && Array.isArray(req.files)) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });
    }
    
    res.status(500).json({
      status: 'error',
      message: `File processing failed: ${error.message}`
    });
  }
};

// Error handling middleware for multer
export const handleMulterError = (error: any, req: Request, res: any, next: Function) => {
  // Clean up temp files on multer error
  if (req.file && req.file.path && fs.existsSync(req.file.path)) {
    fs.unlinkSync(req.file.path);
  }
  if (req.files && Array.isArray(req.files)) {
    req.files.forEach(file => {
      if (file.path && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    });
  }

  if (error instanceof multer.MulterError) {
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
  } else if (error) {
    return res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
  next();
};

// Utility function to clean up temp files (for maintenance)
export const cleanupTempFiles = (maxAgeHours: number = 24): number => {
  const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
  const tempDir = path.join(baseDir, 'temp');
  
  if (!fs.existsSync(tempDir)) return 0;
  
  const maxAge = maxAgeHours * 60 * 60 * 1000; // Convert to milliseconds
  const now = Date.now();
  let deletedCount = 0;
  
  try {
    const files = fs.readdirSync(tempDir);
    
    files.forEach(file => {
      const filePath = path.join(tempDir, file);
      const stats = fs.statSync(filePath);
      
      if (now - stats.mtime.getTime() > maxAge) {
        fs.unlinkSync(filePath);
        deletedCount++;
      }
    });
  } catch (error) {
    console.error('Error cleaning up temp files:', error);
  }
  
  return deletedCount;
};

// Utility function to generate file URL
export const generateFileUrl = (filePath: string): string => {
  const baseDir = process.env.UPLOAD_BASE_DIR || './uploads';
  const relativePath = path.relative(baseDir, filePath);
  return `${relativePath.replace(/\\/g, '/')}`;
};

// Utility function to extract file metadata
export const extractFileMetadata = (file: Express.Multer.File, req: Request) => {
  return {
    originalName: file.originalname,
    filename: file.filename,
    path: file.path,
    size: file.size,
    mimeType: file.mimetype,
    url: (file as any).url,
    encoding: file.encoding
  };
};

export default upload;