"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AnnouncementService_1 = __importDefault(require("../services/AnnouncementService"));
class AnnouncementController {
    /**
     * @swagger
     * /api/announcements:
     *   get:
     *     summary: Get all announcements
     *     tags: [Announcements]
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
     *         name: is_active
     *         schema:
     *           type: boolean
     *         description: Filter by active status
     *     responses:
     *       200:
     *         description: A list of announcements
     *       500:
     *         description: Server error
     */
    async getAllAnnouncements(req, res) {
        try {
            const { page, limit, is_active } = req.query;
            const filter = {};
            if (is_active !== undefined) {
                filter.is_active = is_active === 'true';
            }
            const announcements = await AnnouncementService_1.default.getAllAnnouncements({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: announcements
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
     * /api/announcements/active:
     *   get:
     *     summary: Get active announcements within date range
     *     tags: [Announcements]
     *     responses:
     *       200:
     *         description: A list of active announcements
     *       500:
     *         description: Server error
     */
    async getActiveAnnouncements(req, res) {
        try {
            const announcements = await AnnouncementService_1.default.getActiveAnnouncements();
            res.status(200).json({
                status: 'success',
                data: announcements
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
     * /api/announcements/{id}:
     *   get:
     *     summary: Get announcement by ID
     *     tags: [Announcements]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Announcement ID
     *     responses:
     *       200:
     *         description: Announcement details
     *       404:
     *         description: Announcement not found
     *       500:
     *         description: Server error
     */
    async getAnnouncementById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid announcement ID'
                });
                return;
            }
            const announcement = await AnnouncementService_1.default.getAnnouncementById(id);
            if (!announcement) {
                res.status(404).json({
                    status: 'error',
                    message: 'Announcement not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: announcement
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
     * /api/announcements:
     *   post:
     *     summary: Create a new announcement
     *     tags: [Announcements]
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
     *               content:
     *                 type: string
     *                 required: true
     *               has_action:
     *                 type: boolean
     *               action_label:
     *                 type: string
     *               action_url:
     *                 type: string
     *               action_open_new_tab:
     *                 type: boolean
     *               dismissible:
     *                 type: boolean
     *               start_date:
     *                 type: string
     *                 format: date-time
     *               end_date:
     *                 type: string
     *                 format: date-time
     *               is_active:
     *                 type: boolean
     *     responses:
     *       201:
     *         description: Created announcement
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createAnnouncement(req, res) {
        try {
            const announcement = await AnnouncementService_1.default.createAnnouncement(req.body);
            res.status(201).json({
                status: 'success',
                data: announcement,
                message: 'Announcement created successfully'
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
     * /api/announcements/{id}:
     *   put:
     *     summary: Update an announcement
     *     tags: [Announcements]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Announcement ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               content:
     *                 type: string
     *               has_action:
     *                 type: boolean
     *               action_label:
     *                 type: string
     *               action_url:
     *                 type: string
     *               action_open_new_tab:
     *                 type: boolean
     *               dismissible:
     *                 type: boolean
     *               start_date:
     *                 type: string
     *                 format: date-time
     *               end_date:
     *                 type: string
     *                 format: date-time
     *               is_active:
     *                 type: boolean
     *     responses:
     *       200:
     *         description: Updated announcement
     *       400:
     *         description: Bad request
     *       404:
     *         description: Announcement not found
     *       500:
     *         description: Server error
     */
    async updateAnnouncement(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid announcement ID'
                });
                return;
            }
            const announcement = await AnnouncementService_1.default.updateAnnouncement(id, req.body);
            if (!announcement) {
                res.status(404).json({
                    status: 'error',
                    message: 'Announcement not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: announcement,
                message: 'Announcement updated successfully'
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
     * /api/announcements/{id}:
     *   delete:
     *     summary: Delete an announcement
     *     tags: [Announcements]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Announcement ID
     *     responses:
     *       200:
     *         description: Announcement deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Announcement not found
     *       500:
     *         description: Server error
     */
    async deleteAnnouncement(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid announcement ID'
                });
                return;
            }
            const success = await AnnouncementService_1.default.deleteAnnouncement(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Announcement not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Announcement deleted successfully'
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
     * /api/announcements/search:
     *   get:
     *     summary: Search announcements by name or content
     *     tags: [Announcements]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching announcements
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchAnnouncements(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const announcements = await AnnouncementService_1.default.searchAnnouncements(query);
            res.status(200).json({
                status: 'success',
                data: announcements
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
exports.default = new AnnouncementController();
