"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class AnnouncementService {
    /**
     * Get all announcements with optional filtering
     */
    async getAllAnnouncements(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const announcements = await models_1.Announcement.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: [
                'id', 'name', 'content', 'has_action', 'action_label', 'action_url',
                'action_open_new_tab', 'dismissible', 'start_date', 'end_date', 'is_active'
            ],
            order: [['id', 'DESC']]
        });
        return announcements.map(announcement => announcement.get({ plain: true }));
    }
    /**
     * Get announcement by ID
     */
    async getAnnouncementById(id) {
        const announcement = await models_1.Announcement.findByPk(id, {
            attributes: [
                'id', 'name', 'content', 'has_action', 'action_label', 'action_url',
                'action_open_new_tab', 'dismissible', 'start_date', 'end_date', 'is_active'
            ]
        });
        if (!announcement)
            return null;
        return announcement.get({ plain: true });
    }
    /**
     * Get active announcements within date range
     */
    async getActiveAnnouncements() {
        const currentDate = new Date();
        const announcements = await models_1.Announcement.findAll({
            where: {
                is_active: true,
                [sequelize_1.Op.or]: [
                    {
                        [sequelize_1.Op.and]: [
                            { start_date: null },
                            { end_date: null }
                        ]
                    },
                    {
                        [sequelize_1.Op.and]: [
                            { start_date: { [sequelize_1.Op.lte]: currentDate } },
                            { end_date: null }
                        ]
                    },
                    {
                        [sequelize_1.Op.and]: [
                            { start_date: null },
                            { end_date: { [sequelize_1.Op.gte]: currentDate } }
                        ]
                    },
                    {
                        [sequelize_1.Op.and]: [
                            { start_date: { [sequelize_1.Op.lte]: currentDate } },
                            { end_date: { [sequelize_1.Op.gte]: currentDate } }
                        ]
                    }
                ]
            },
            attributes: [
                'id', 'name', 'content', 'has_action', 'action_label', 'action_url',
                'action_open_new_tab', 'dismissible', 'start_date', 'end_date', 'is_active'
            ],
            order: [['id', 'DESC']]
        });
        return announcements.map(announcement => announcement.get({ plain: true }));
    }
    /**
     * Create a new announcement
     */
    async createAnnouncement(data) {
        // Validate action fields if has_action is true
        if (data.has_action && !data.action_label) {
            throw new Error('Action label is required when has_action is true');
        }
        // Validate date range
        if (data.start_date && data.end_date && new Date(data.start_date) > new Date(data.end_date)) {
            throw new Error('Start date cannot be after end date');
        }
        const announcement = await models_1.Announcement.create(data);
        const result = announcement.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing announcement
     */
    async updateAnnouncement(id, data) {
        const announcement = await models_1.Announcement.findByPk(id);
        if (!announcement)
            return null;
        // Validate action fields if has_action is true
        if (data.has_action === true && !data.action_label && !announcement.action_label) {
            throw new Error('Action label is required when has_action is true');
        }
        // Validate date range
        const startDate = data.start_date !== undefined ? data.start_date : announcement.start_date;
        const endDate = data.end_date !== undefined ? data.end_date : announcement.end_date;
        if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
            throw new Error('Start date cannot be after end date');
        }
        await announcement.update(data);
        const result = announcement.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete an announcement
     */
    async deleteAnnouncement(id) {
        const announcement = await models_1.Announcement.findByPk(id);
        if (!announcement)
            return false;
        await announcement.destroy();
        return true;
    }
    /**
     * Search announcements by name or content
     */
    async searchAnnouncements(query) {
        const announcements = await models_1.Announcement.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { content: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: [
                'id', 'name', 'content', 'has_action', 'action_label', 'action_url',
                'action_open_new_tab', 'dismissible', 'start_date', 'end_date', 'is_active'
            ],
            order: [['id', 'DESC']]
        });
        return announcements.map(announcement => announcement.get({ plain: true }));
    }
    /**
     * Toggle announcement active status
     */
    async toggleActiveStatus(id) {
        const announcement = await models_1.Announcement.findByPk(id);
        if (!announcement)
            return null;
        await announcement.update({ is_active: !announcement.is_active });
        const result = announcement.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
}
exports.default = new AnnouncementService();
