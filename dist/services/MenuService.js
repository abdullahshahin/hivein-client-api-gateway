"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class MenuService {
    /**
     * Get all menus with optional filtering
     */
    async getAllMenus(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const menus = await models_1.Menu.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'slug', 'status'],
            order: [['id', 'ASC']]
        });
        return menus.map(menu => menu.get({ plain: true }));
    }
    /**
     * Get menu by ID with nested nodes
     */
    async getMenuById(id) {
        const menu = await models_1.Menu.findByPk(id, {
            attributes: ['id', 'name', 'slug', 'status'],
            include: [
                {
                    model: models_1.MenuNode,
                    as: 'nodes',
                    attributes: [
                        'id', 'menu_id', 'parent_id', 'reference_id',
                        'reference_type', 'url', 'icon_font', 'position',
                        'title', 'css_class', 'target', 'has_child'
                    ],
                    where: { parent_id: 0 }, // Get only root nodes
                    required: false,
                    include: [
                        {
                            model: models_1.MenuNode,
                            as: 'children',
                            attributes: [
                                'id', 'menu_id', 'parent_id', 'reference_id',
                                'reference_type', 'url', 'icon_font', 'position',
                                'title', 'css_class', 'target', 'has_child'
                            ],
                            required: false,
                            include: [
                                {
                                    model: models_1.MenuNode,
                                    as: 'children',
                                    attributes: [
                                        'id', 'menu_id', 'parent_id', 'reference_id',
                                        'reference_type', 'url', 'icon_font', 'position',
                                        'title', 'css_class', 'target', 'has_child'
                                    ],
                                    required: false
                                }
                            ]
                        }
                    ]
                }
            ],
            order: [
                [{ model: models_1.MenuNode, as: 'nodes' }, 'position', 'ASC'],
                [{ model: models_1.MenuNode, as: 'nodes' }, { model: models_1.MenuNode, as: 'children' }, 'position', 'ASC'],
                [
                    { model: models_1.MenuNode, as: 'nodes' },
                    { model: models_1.MenuNode, as: 'children' },
                    { model: models_1.MenuNode, as: 'children' },
                    'position',
                    'ASC'
                ]
            ]
        });
        if (!menu)
            return null;
        return menu.get({ plain: true });
    }
    /**
     * Get menu by slug with nested nodes
     */
    async getMenuBySlug(slug) {
        const menu = await models_1.Menu.findOne({
            where: { slug },
            attributes: ['id', 'name', 'slug', 'status'],
            include: [
                {
                    model: models_1.MenuNode,
                    as: 'nodes',
                    attributes: [
                        'id', 'menu_id', 'parent_id', 'reference_id',
                        'reference_type', 'url', 'icon_font', 'position',
                        'title', 'css_class', 'target', 'has_child'
                    ],
                    where: { parent_id: 0 }, // Get only root nodes
                    required: false,
                    include: [
                        {
                            model: models_1.MenuNode,
                            as: 'children',
                            attributes: [
                                'id', 'menu_id', 'parent_id', 'reference_id',
                                'reference_type', 'url', 'icon_font', 'position',
                                'title', 'css_class', 'target', 'has_child'
                            ],
                            required: false,
                            include: [
                                {
                                    model: models_1.MenuNode,
                                    as: 'children',
                                    attributes: [
                                        'id', 'menu_id', 'parent_id', 'reference_id',
                                        'reference_type', 'url', 'icon_font', 'position',
                                        'title', 'css_class', 'target', 'has_child'
                                    ],
                                    required: false
                                }
                            ]
                        }
                    ]
                }
            ],
            order: [
                [{ model: models_1.MenuNode, as: 'nodes' }, 'position', 'ASC'],
                [{ model: models_1.MenuNode, as: 'nodes' }, { model: models_1.MenuNode, as: 'children' }, 'position', 'ASC'],
                [
                    { model: models_1.MenuNode, as: 'nodes' },
                    { model: models_1.MenuNode, as: 'children' },
                    { model: models_1.MenuNode, as: 'children' },
                    'position',
                    'ASC'
                ]
            ]
        });
        if (!menu)
            return null;
        return menu.get({ plain: true });
    }
    /**
     * Create a new menu
     */
    async createMenu(data) {
        const menu = await models_1.Menu.create(data);
        return menu.get({ plain: true });
    }
    /**
     * Update an existing menu
     */
    async updateMenu(id, data) {
        const menu = await models_1.Menu.findByPk(id);
        if (!menu)
            return null;
        await menu.update(data);
        return menu.get({ plain: true });
    }
    /**
     * Delete a menu and its nodes
     */
    async deleteMenu(id) {
        const menu = await models_1.Menu.findByPk(id);
        if (!menu)
            return false;
        // Delete all related menu nodes first
        await models_1.MenuNode.destroy({ where: { menu_id: id } });
        // Then delete the menu
        await menu.destroy();
        return true;
    }
    /**
     * Search menus by name or slug
     */
    async searchMenus(query) {
        const menus = await models_1.Menu.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { slug: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'name', 'slug', 'status']
        });
        return menus.map(menu => menu.get({ plain: true }));
    }
}
exports.default = new MenuService();
