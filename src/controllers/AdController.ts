import { Request, Response } from 'express';
import AdService from '../services/AdService';

class AdController {
  /**
   * @swagger
   * /api/ads:
   *   get:
   *     summary: Get all ads
   *     tags: [Ads]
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
   *         name: status
   *         schema:
   *           type: string
   *         description: Filter by status
   *       - in: query
   *         name: location
   *         schema:
   *           type: string
   *         description: Filter by location
   *     responses:
   *       200:
   *         description: A list of ads
   *       500:
   *         description: Server error
   */
  async getAllAds(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, location } = req.query;
      const filter: any = {};
      
      if (status) {
        filter.status = status;
      }

      if (location) {
        filter.location = location;
      }
      
      const ads = await AdService.getAllAds({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: ads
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
   * /api/ads/{id}:
   *   get:
   *     summary: Get ad by ID
   *     tags: [Ads]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Ad ID
   *     responses:
   *       200:
   *         description: Ad details
   *       404:
   *         description: Ad not found
   *       500:
   *         description: Server error
   */
  async getAdById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid ad ID'
        });
        return;
      }
      
      const ad = await AdService.getAdById(id);
      
      if (!ad) {
        res.status(404).json({
          status: 'error',
          message: 'Ad not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: ad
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
   * /api/ads/key/{key}:
   *   get:
   *     summary: Get ad by key
   *     tags: [Ads]
   *     parameters:
   *       - in: path
   *         name: key
   *         required: true
   *         schema:
   *           type: string
   *         description: Ad key
   *     responses:
   *       200:
   *         description: Ad details
   *       404:
   *         description: Ad not found
   *       500:
   *         description: Server error
   */
  async getAdByKey(req: Request, res: Response): Promise<void> {
    try {
      const key = req.params.key;
      
      if (!key) {
        res.status(400).json({
          status: 'error',
          message: 'Ad key is required'
        });
        return;
      }
      
      const ad = await AdService.getAdByKey(key);
      
      if (!ad) {
        res.status(404).json({
          status: 'error',
          message: 'Ad not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: ad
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
   * /api/ads:
   *   post:
   *     summary: Create a new ad
   *     tags: [Ads]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *                 required: true
   *               key:
   *                 type: string
   *                 required: true
   *               location:
   *                 type: string
   *               image:
   *                 type: string
   *               url:
   *                 type: string
   *               order:
   *                 type: integer
   *               status:
   *                 type: string
   *               open_in_new_tab:
   *                 type: boolean
   *               tablet_image:
   *                 type: string
   *               mobile_image:
   *                 type: string
   *               expired_at:
   *                 type: string
   *                 format: date-time
   *     responses:
   *       201:
   *         description: Created ad
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createAd(req: Request, res: Response): Promise<void> {
    try {
      const ad = await AdService.createAd(req.body);
      
      res.status(201).json({
        status: 'success',
        data: ad,
        message: 'Ad created successfully'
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
   * /api/ads/{id}:
   *   put:
   *     summary: Update an ad
   *     tags: [Ads]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Ad ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               key:
   *                 type: string
   *               location:
   *                 type: string
   *               image:
   *                 type: string
   *               url:
   *                 type: string
   *               order:
   *                 type: integer
   *               status:
   *                 type: string
   *               open_in_new_tab:
   *                 type: boolean
   *               tablet_image:
   *                 type: string
   *               mobile_image:
   *                 type: string
   *               expired_at:
   *                 type: string
   *                 format: date-time
   *     responses:
   *       200:
   *         description: Updated ad
   *       400:
   *         description: Bad request
   *       404:
   *         description: Ad not found
   *       500:
   *         description: Server error
   */
  async updateAd(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid ad ID'
        });
        return;
      }
      
      const ad = await AdService.updateAd(id, req.body);
      
      if (!ad) {
        res.status(404).json({
          status: 'error',
          message: 'Ad not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: ad,
        message: 'Ad updated successfully'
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
   * /api/ads/{id}:
   *   delete:
   *     summary: Delete an ad
   *     tags: [Ads]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Ad ID
   *     responses:
   *       200:
   *         description: Ad deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Ad not found
   *       500:
   *         description: Server error
   */
  async deleteAd(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid ad ID'
        });
        return;
      }
      
      const success = await AdService.deleteAd(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Ad not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Ad deleted successfully'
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
   * /api/ads/search:
   *   get:
   *     summary: Search ads by name or key
   *     tags: [Ads]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching ads
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchAds(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const ads = await AdService.searchAds(query);
      
      res.status(200).json({
        status: 'success',
        data: ads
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
   * /api/ads/{id}/click:
   *   post:
   *     summary: Increment ad click count
   *     tags: [Ads]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Ad ID
   *     responses:
   *       200:
   *         description: Click count updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Ad not found
   *       500:
   *         description: Server error
   */
  async incrementClick(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid ad ID'
        });
        return;
      }
      
      const ad = await AdService.incrementClick(id);
      
      if (!ad) {
        res.status(404).json({
          status: 'error',
          message: 'Ad not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: ad,
        message: 'Click count updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new AdController();