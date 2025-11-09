import express from 'express';
import path from 'path';
import fs from 'fs';

/**
 * Middleware for serving static uploaded files
 */
export const serveStaticFiles = (app: express.Application) => {
  const uploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
  
  // Ensure upload directory exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Serve static files from uploads directory
  app.use('/uploads', express.static(uploadDir, {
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
      } else if (ext && ['pdf', 'doc', 'docx', 'xls', 'xlsx'].includes(ext)) {
        // Cache documents for 30 minutes
        res.set('Cache-Control', 'public, max-age=1800');
      } else {
        // No cache for other files
        res.set('Cache-Control', 'no-cache');
      }
    },
    // Enable directory listing for development (disable in production)
    index: process.env.NODE_ENV === 'development'
  }));

  console.log(`Static files served from: ${uploadDir}`);
};

/**
 * Security middleware for file access
 */
export const secureFileAccess = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const filePath = req.path;
  const uploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
  const fullPath = path.join(uploadDir, filePath);

  // Prevent directory traversal attacks
  if (!fullPath.startsWith(path.resolve(uploadDir))) {
    return res.status(403).json({
      status: 'error',
      message: 'Access denied'
    });
  }

  // Check if file exists
  if (!fs.existsSync(fullPath)) {
    return res.status(404).json({
      status: 'error',
      message: 'File not found'
    });
  }

  next();
};

/**
 * File download middleware with logging
 */
export const downloadFile = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const filePath = req.path;
  const uploadDir = process.env.UPLOAD_BASE_DIR || './uploads';
  const fullPath = path.join(uploadDir, filePath);

  try {
    // Security check
    if (!fullPath.startsWith(path.resolve(uploadDir))) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied'
      });
    }

    // Check if file exists
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({
        status: 'error',
        message: 'File not found'
      });
    }

    // Get file stats
    const stats = fs.statSync(fullPath);
    const fileName = path.basename(fullPath);

    // Set headers for download
    res.set({
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Content-Length': stats.size.toString(),
      'Content-Type': 'application/octet-stream'
    });

    // Log download (you can enhance this with database logging)
    console.log(`File downloaded: ${filePath} (${stats.size} bytes)`);

    // Stream file to response
    const stream = fs.createReadStream(fullPath);
    stream.pipe(res);

  } catch (error: any) {
    console.error('File download error:', error);
    res.status(500).json({
      status: 'error',
      message: 'File download failed'
    });
  }
};

/**
 * Thumbnail serving middleware (placeholder for future implementation)
 */
export const serveThumbnail = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const { size = '150x150' } = req.query;
  const filePath = req.params.filePath;
  
  // TODO: Implement thumbnail generation
  // For now, serve original file
  req.url = `/uploads/${filePath}`;
  next();
};

export default serveStaticFiles;