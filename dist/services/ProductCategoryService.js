"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class ProductCategoryService {
    /**
     * Get all product categories with optional filtering
     */
    async getAllCategories(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const categories = await models_1.ProductCategory.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    /**
     * Get category hierarchy (tree structure)
     */
    async getCategoryHierarchy() {
        const categories = await models_1.ProductCategory.findAll({
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        // Build hierarchy
        const categoryMap = new Map();
        const rootCategories = [];
        // First pass: create map of all categories with children array
        categories.forEach(category => {
            const categoryData = category.get({ plain: true });
            categoryData.children = [];
            categoryMap.set(categoryData.id, categoryData);
        });
        // Second pass: build hierarchy
        categories.forEach(category => {
            const categoryData = categoryMap.get(category.id);
            if (categoryData) {
                if (category.parent_id === 0) {
                    rootCategories.push(categoryData);
                }
                else {
                    const parent = categoryMap.get(category.parent_id);
                    if (parent && parent.children) {
                        parent.children.push(categoryData);
                    }
                }
            }
        });
        return rootCategories;
    }
    /**
     * Get category by ID with children
     */
    async getCategoryById(id) {
        const category = await models_1.ProductCategory.findByPk(id, {
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            include: [
                {
                    model: models_1.ProductCategory,
                    as: 'children',
                    attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured']
                }
            ]
        });
        if (!category)
            return null;
        return category.get({ plain: true });
    }
    /**
     * Get category with products
     */
    async getCategoryWithProducts(id, options) {
        const { page = 1, limit = 10 } = options || {};
        const category = await models_1.ProductCategory.findByPk(id, {
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            include: [
                {
                    model: models_1.Product,
                    as: 'products',
                    attributes: ['id', 'name', 'description', 'status', 'sku', 'price', 'sale_price', 'image', 'is_featured'],
                    through: { attributes: [] },
                    limit
                }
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
        const category = await models_1.ProductCategory.create(data);
        const result = category.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing category
     */
    async updateCategory(id, data) {
        const category = await models_1.ProductCategory.findByPk(id);
        if (!category)
            return null;
        await category.update(data);
        const result = category.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a category and its children
     */
    async deleteCategory(id) {
        const category = await models_1.ProductCategory.findByPk(id);
        if (!category)
            return false;
        // First, delete all child categories recursively
        await this.deleteChildCategories(id);
        // Then delete the category itself
        await category.destroy();
        return true;
    }
    /**
     * Delete child categories recursively
     */
    async deleteChildCategories(parentId) {
        const childCategories = await models_1.ProductCategory.findAll({
            where: { parent_id: parentId },
            attributes: ['id']
        });
        for (const child of childCategories) {
            await this.deleteChildCategories(child.id);
            await child.destroy();
        }
    }
    /**
     * Search categories by name
     */
    async searchCategories(query) {
        const categories = await models_1.ProductCategory.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured'],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    /**
     * Get featured categories
     */
    async getFeaturedCategories() {
        const categories = await models_1.ProductCategory.findAll({
            where: {
                is_featured: 1,
                status: 'published'
            },
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    /**
     * Update category positions
     */
    async updateCategoryPositions(positions) {
        try {
            for (const position of positions) {
                await models_1.ProductCategory.update({ order: position.order }, { where: { id: position.id } });
            }
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Get root categories (parent_id = 0)
     */
    async getRootCategories() {
        const categories = await models_1.ProductCategory.findAll({
            where: { parent_id: 0 },
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
    /**
     * Get children of a specific category
     */
    async getCategoryChildren(parentId) {
        const categories = await models_1.ProductCategory.findAll({
            where: { parent_id: parentId },
            attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return categories.map(category => category.get({ plain: true }));
    }
}
exports.default = new ProductCategoryService();
