"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
class CategoryService {
    /**
     * Get all categories with optional filtering
     */
    async getAllCategories(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const categories = await models_1.Category.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: [
                'id', 'name', 'parent_id', 'description', 'status',
                'author_id', 'author_type', 'icon', 'order',
                'is_featured', 'is_default'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    /**
     * Get category hierarchy
     */
    async getCategoryHierarchy(options) {
        const { filter = {} } = options || {};
        // Get root categories (parent_id = 0)
        const rootCategories = await models_1.Category.findAll({
            where: {
                parent_id: 0,
                ...filter
            },
            attributes: [
                'id', 'name', 'parent_id', 'description', 'status',
                'author_id', 'author_type', 'icon', 'order',
                'is_featured', 'is_default'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']],
            include: [
                {
                    model: models_1.Category,
                    as: 'children',
                    attributes: [
                        'id', 'name', 'parent_id', 'description', 'status',
                        'author_id', 'author_type', 'icon', 'order',
                        'is_featured', 'is_default'
                    ],
                    required: false,
                    order: [['order', 'ASC'], ['id', 'ASC']],
                    include: [
                        {
                            model: models_1.Category,
                            as: 'children',
                            attributes: [
                                'id', 'name', 'parent_id', 'description', 'status',
                                'author_id', 'author_type', 'icon', 'order',
                                'is_featured', 'is_default'
                            ],
                            required: false,
                            order: [['order', 'ASC'], ['id', 'ASC']]
                        }
                    ]
                }
            ]
        });
        return rootCategories.map(category => category.get({ plain: true }));
    }
    /**
     * Get category by ID with children
     */
    async getCategoryById(id) {
        const category = await models_1.Category.findByPk(id, {
            attributes: [
                'id', 'name', 'parent_id', 'description', 'status',
                'author_id', 'author_type', 'icon', 'order',
                'is_featured', 'is_default'
            ],
            include: [
                {
                    model: models_1.Category,
                    as: 'children',
                    attributes: [
                        'id', 'name', 'parent_id', 'description', 'status',
                        'author_id', 'author_type', 'icon', 'order',
                        'is_featured', 'is_default'
                    ],
                    required: false,
                    order: [['order', 'ASC'], ['id', 'ASC']],
                    include: [
                        {
                            model: models_1.Category,
                            as: 'children',
                            attributes: [
                                'id', 'name', 'parent_id', 'description', 'status',
                                'author_id', 'author_type', 'icon', 'order',
                                'is_featured', 'is_default'
                            ],
                            required: false,
                            order: [['order', 'ASC'], ['id', 'ASC']]
                        }
                    ]
                }
            ],
            order: [
                [{ model: models_1.Category, as: 'children' }, 'order', 'ASC'],
                [{ model: models_1.Category, as: 'children' }, 'id', 'ASC'],
                [{ model: models_1.Category, as: 'children' }, { model: models_1.Category, as: 'children' }, 'order', 'ASC'],
                [{ model: models_1.Category, as: 'children' }, { model: models_1.Category, as: 'children' }, 'id', 'ASC']
            ]
        });
        if (!category)
            return null;
        return category.get({ plain: true });
    }
    /**
     * Create a new category
     */
    async createCategory(data) {
        const category = await models_1.Category.create(data);
        return category.get({ plain: true });
    }
    /**
     * Update an existing category
     */
    async updateCategory(id, data) {
        const category = await models_1.Category.findByPk(id);
        if (!category)
            return null;
        await category.update(data);
        return category.get({ plain: true });
    }
    /**
     * Delete a category and its children
     */
    async deleteCategory(id) {
        const t = await database_1.sequelize.transaction();
        try {
            const category = await models_1.Category.findByPk(id, { transaction: t });
            if (!category) {
                await t.rollback();
                return false;
            }
            // Get all children categories recursively
            const childrenIds = await this.getAllChildrenIds(id, t);
            // Delete all children
            if (childrenIds.length > 0) {
                await models_1.Category.destroy({
                    where: { id: childrenIds },
                    transaction: t
                });
            }
            // Delete the category itself
            await category.destroy({ transaction: t });
            await t.commit();
            return true;
        }
        catch (error) {
            await t.rollback();
            throw error;
        }
    }
    /**
     * Search categories by name
     */
    async searchCategories(query) {
        const categories = await models_1.Category.findAll({
            where: {
                name: { [sequelize_1.Op.like]: `%${query}%` }
            },
            attributes: [
                'id', 'name', 'parent_id', 'description', 'status',
                'author_id', 'author_type', 'icon', 'order',
                'is_featured', 'is_default'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    /**
     * Helper function to get all children IDs recursively
     */
    async getAllChildrenIds(parentId, transaction) {
        const children = await models_1.Category.findAll({
            where: { parent_id: parentId },
            attributes: ['id'],
            transaction
        });
        const childrenIds = children.map(child => child.id);
        // Recursively get all grandchildren
        for (const childId of childrenIds) {
            const grandchildrenIds = await this.getAllChildrenIds(childId, transaction);
            childrenIds.push(...grandchildrenIds);
        }
        return childrenIds;
    }
}
exports.default = new CategoryService();
