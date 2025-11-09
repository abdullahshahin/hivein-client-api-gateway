import { Request, Response } from 'express';
import MediaSettingService from '../services/MediaSettingService';

class MediaSettingController {
  /**
   * @swagger
   * /api/media/settings:
   *   get:
   *     summary: Get all media settings
   *     tags: [MediaSettings]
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
   *         name: media_id
   *         schema:
   *           type: integer
   *         description: Filter by media ID
   *       - in: query
   *         name: user_id
   *         schema:
   *           type: integer
   *         description: Filter by user ID
   *       - in: query
   *         name: key
   *         schema:
   *           type: string
   *         description: Filter by key
   *     responses:
   *       200:
   *         description: A list of media settings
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
   *                     $ref: '#/components/schemas/MediaSetting'
   */
  async getAllSettings(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, media_id, user_id, key } = req.query;
      const filter: any = {};
      
      if (media_id) filter.media_id = parseInt(media_id as string);
      if (user_id) filter.user_id = parseInt(user_id as string);
      if (key) filter.key = key;
      
      const settings = await MediaSettingService.getAllSettings({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: settings
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/{id}:
   *   get:
   *     summary: Get media setting by ID
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Media setting ID
   *     responses:
   *       200:
   *         description: Media setting details
   *       404:
   *         description: Media setting not found
   */
  async getSettingById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid setting ID'
        });
        return;
      }
      
      const setting = await MediaSettingService.getSettingById(id);
      
      if (!setting) {
        res.status(404).json({
          status: 'error',
          message: 'Media setting not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: setting
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/key/{key}:
   *   get:
   *     summary: Get media setting by key
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: key
   *         required: true
   *         schema:
   *           type: string
   *         description: Setting key
   *     responses:
   *       200:
   *         description: Media setting details
   *       404:
   *         description: Media setting not found
   */
  async getSettingByKey(req: Request, res: Response): Promise<void> {
    try {
      const key = req.params.key;
      
      if (!key) {
        res.status(400).json({
          status: 'error',
          message: 'Setting key is required'
        });
        return;
      }
      
      const setting = await MediaSettingService.getSettingByKey(key);
      
      if (!setting) {
        res.status(404).json({
          status: 'error',
          message: 'Media setting not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: setting
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/media/{mediaId}:
   *   get:
   *     summary: Get media settings by media ID
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: mediaId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Media file ID
   *     responses:
   *       200:
   *         description: List of media settings for the media file
   */
  async getSettingsByMedia(req: Request, res: Response): Promise<void> {
    try {
      const mediaId = parseInt(req.params.mediaId || '0');
      
      if (isNaN(mediaId) || mediaId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid media ID'
        });
        return;
      }
      
      const settings = await MediaSettingService.getSettingsByMedia(mediaId);
      
      res.status(200).json({
        status: 'success',
        data: settings
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/user/{userId}:
   *   get:
   *     summary: Get media settings by user ID
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *     responses:
   *       200:
   *         description: List of media settings for the user
   */
  async getSettingsByUser(req: Request, res: Response): Promise<void> {
    try {
      const userId = parseInt(req.params.userId || '0');
      
      if (isNaN(userId) || userId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid user ID'
        });
        return;
      }
      
      const settings = await MediaSettingService.getSettingsByUser(userId);
      
      res.status(200).json({
        status: 'success',
        data: settings
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings:
   *   post:
   *     summary: Create a new media setting
   *     tags: [MediaSettings]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - key
   *             properties:
   *               key:
   *                 type: string
   *                 example: "thumbnail_size"
   *               value:
   *                 type: string
   *                 example: "150x150"
   *               media_id:
   *                 type: integer
   *                 example: 1
   *               user_id:
   *                 type: integer
   *                 example: 1
   *     responses:
   *       201:
   *         description: Created media setting
   */
  async createSetting(req: Request, res: Response): Promise<void> {
    try {
      const { key, value, media_id, user_id } = req.body;
      
      if (!key) {
        res.status(400).json({
          status: 'error',
          message: 'Key is required'
        });
        return;
      }
      
      const setting = await MediaSettingService.createSetting({
        key,
        value: value || null,
        media_id: media_id || null,
        user_id: user_id || null
      });
      
      res.status(201).json({
        status: 'success',
        data: setting,
        message: 'Media setting created successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/{id}:
   *   put:
   *     summary: Update a media setting
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Media setting ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               key:
   *                 type: string
   *               value:
   *                 type: string
   *               media_id:
   *                 type: integer
   *               user_id:
   *                 type: integer
   *     responses:
   *       200:
   *         description: Updated media setting
   *       404:
   *         description: Media setting not found
   */
  async updateSetting(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const updateData = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid setting ID'
        });
        return;
      }
      
      const setting = await MediaSettingService.updateSetting(id, updateData);
      
      if (!setting) {
        res.status(404).json({
          status: 'error',
          message: 'Media setting not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: setting,
        message: 'Media setting updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/key/{key}:
   *   put:
   *     summary: Update or create media setting by key
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: key
   *         required: true
   *         schema:
   *           type: string
   *         description: Setting key
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - value
   *             properties:
   *               value:
   *                 type: string
   *               media_id:
   *                 type: integer
   *               user_id:
   *                 type: integer
   *     responses:
   *       200:
   *         description: Updated or created media setting
   */
  async updateSettingByKey(req: Request, res: Response): Promise<void> {
    try {
      const key = req.params.key;
      const { value, media_id, user_id } = req.body;
      
      if (!key || value === undefined) {
        res.status(400).json({
          status: 'error',
          message: 'Key and value are required'
        });
        return;
      }
      
      const setting = await MediaSettingService.updateSettingByKey(
        key,
        value,
        media_id,
        user_id
      );
      
      res.status(200).json({
        status: 'success',
        data: setting,
        message: 'Media setting updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/{id}:
   *   delete:
   *     summary: Delete a media setting
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Media setting ID
   *     responses:
   *       200:
   *         description: Media setting deleted
   *       404:
   *         description: Media setting not found
   */
  async deleteSetting(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid setting ID'
        });
        return;
      }
      
      const success = await MediaSettingService.deleteSetting(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Media setting not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Media setting deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/key/{key}:
   *   delete:
   *     summary: Delete media setting by key
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: path
   *         name: key
   *         required: true
   *         schema:
   *           type: string
   *         description: Setting key
   *       - in: query
   *         name: media_id
   *         schema:
   *           type: integer
   *         description: Media ID filter
   *       - in: query
   *         name: user_id
   *         schema:
   *           type: integer
   *         description: User ID filter
   *     responses:
   *       200:
   *         description: Media setting deleted
   *       404:
   *         description: Media setting not found
   */
  async deleteSettingByKey(req: Request, res: Response): Promise<void> {
    try {
      const key = req.params.key;
      const { media_id, user_id } = req.query;
      
      if (!key) {
        res.status(400).json({
          status: 'error',
          message: 'Setting key is required'
        });
        return;
      }
      
      const mediaIdNum = media_id ? parseInt(media_id as string) : undefined;
      const userIdNum = user_id ? parseInt(user_id as string) : undefined;
      
      const success = await MediaSettingService.deleteSettingByKey(
        key,
        mediaIdNum,
        userIdNum
      );
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Media setting not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Media setting deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/media/settings/search:
   *   get:
   *     summary: Search media settings
   *     tags: [MediaSettings]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching media settings
   */
  async searchSettings(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const settings = await MediaSettingService.searchSettings(query);
      
      res.status(200).json({
        status: 'success',
        data: settings
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new MediaSettingController();