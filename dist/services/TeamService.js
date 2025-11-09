"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class TeamService {
    /**
     * Get all team members with optional filtering
     */
    async getAllTeamMembers(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const teamMembers = await models_1.Team.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ],
            order: [['name', 'ASC']]
        });
        return teamMembers.map(member => {
            const result = member.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get team member by ID
     */
    async getTeamMemberById(id) {
        const member = await models_1.Team.findByPk(id, {
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ]
        });
        if (!member)
            return null;
        const result = member.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Create a new team member
     */
    async createTeamMember(data) {
        const member = await models_1.Team.create(data);
        const result = member.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing team member
     */
    async updateTeamMember(id, data) {
        const member = await models_1.Team.findByPk(id);
        if (!member)
            return null;
        await member.update(data);
        const result = member.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a team member
     */
    async deleteTeamMember(id) {
        const member = await models_1.Team.findByPk(id);
        if (!member)
            return false;
        await member.destroy();
        return true;
    }
    /**
     * Get published team members
     */
    async getPublishedTeamMembers() {
        const members = await models_1.Team.findAll({
            where: { status: 'published' },
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ],
            order: [['name', 'ASC']]
        });
        return members.map(member => {
            const result = member.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Search team members by name, title, location, or description
     */
    async searchTeamMembers(query) {
        const members = await models_1.Team.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { title: { [sequelize_1.Op.like]: `%${query}%` } },
                    { location: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ],
            order: [['name', 'ASC']]
        });
        return members.map(member => {
            const result = member.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get team members by location
     */
    async getTeamMembersByLocation(location) {
        const members = await models_1.Team.findAll({
            where: {
                location: { [sequelize_1.Op.like]: `%${location}%` },
                status: 'published'
            },
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ],
            order: [['name', 'ASC']]
        });
        return members.map(member => {
            const result = member.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get team members by title/role
     */
    async getTeamMembersByTitle(title) {
        const members = await models_1.Team.findAll({
            where: {
                title: { [sequelize_1.Op.like]: `%${title}%` },
                status: 'published'
            },
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ],
            order: [['name', 'ASC']]
        });
        return members.map(member => {
            const result = member.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get team leadership (assuming certain titles indicate leadership)
     */
    async getTeamLeadership() {
        const leaderships = ['CEO', 'CTO', 'CIO', 'CFO', 'COO', 'President', 'Director', 'VP', 'Vice President', 'Manager'];
        const members = await models_1.Team.findAll({
            where: {
                title: {
                    [sequelize_1.Op.or]: leaderships.map(role => ({ [sequelize_1.Op.like]: `%${role}%` }))
                },
                status: 'published'
            },
            attributes: [
                'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
                'content', 'phone', 'email', 'address', 'website', 'description'
            ],
            order: [['name', 'ASC']]
        });
        return members.map(member => {
            const result = member.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
}
exports.default = new TeamService();
