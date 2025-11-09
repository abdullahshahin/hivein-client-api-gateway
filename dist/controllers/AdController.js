"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AdService_1 = __importDefault(require("../services/AdService"));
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
    async getAllAds(req, res) {
        try {
            const { page, limit, status, location } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            if (location) {
                filter.location = location;
            }
            const ads = await AdService_1.default.getAllAds({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: ads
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
    async getAdById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid ad ID'
                });
                return;
            }
            const ad = await AdService_1.default.getAdById(id);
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
    async getAdByKey(req, res) {
        try {
            const key = req.params.key;
            if (!key) {
                res.status(400).json({
                    status: 'error',
                    message: 'Ad key is required'
                });
                return;
            }
            const ad = await AdService_1.default.getAdByKey(key);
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
    async createAd(req, res) {
        try {
            const ad = await AdService_1.default.createAd(req.body);
            res.status(201).json({
                status: 'success',
                data: ad,
                message: 'Ad created successfully'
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
    async updateAd(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid ad ID'
                });
                return;
            }
            const ad = await AdService_1.default.updateAd(id, req.body);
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
    async deleteAd(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid ad ID'
                });
                return;
            }
            const success = await AdService_1.default.deleteAd(id);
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
    async searchAds(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const ads = await AdService_1.default.searchAds(query);
            res.status(200).json({
                status: 'success',
                data: ads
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
    async incrementClick(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid ad ID'
                });
                return;
            }
            const ad = await AdService_1.default.incrementClick(id);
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
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
}
exports.default = new AdController();
