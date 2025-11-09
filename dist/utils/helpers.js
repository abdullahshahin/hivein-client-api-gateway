"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.slugify = void 0;
exports.transformToResponse = transformToResponse;
exports.transformTreeToResponse = transformTreeToResponse;
exports.buildTree = buildTree;
exports.paginateArray = paginateArray;
/**
 * Generate a slug from a string
 * @param str - String to slugify
 */
const slugify = (str) => {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
};
exports.slugify = slugify;
/**
 * Transform an entity to a response object
 * @param entity - Database entity
 * @param excludeFields - Fields to exclude
 */
function transformToResponse(entity, excludeFields = ['created_at', 'updated_at']) {
    if (!entity)
        return entity;
    const response = { ...entity };
    excludeFields.forEach(field => {
        delete response[field];
    });
    return response;
}
/**
 * Recursively transform a tree structure
 * @param tree - Tree structure
 * @param childrenKey - Key for children
 * @param excludeFields - Fields to exclude
 */
function transformTreeToResponse(tree, childrenKey = 'children', excludeFields = ['created_at', 'updated_at']) {
    if (!tree)
        return tree;
    // Handle array of items
    if (Array.isArray(tree)) {
        return tree.map(item => transformTreeToResponse(item, childrenKey, excludeFields));
    }
    // Handle single item
    const response = transformToResponse(tree, excludeFields);
    // Process children recursively if they exist
    if (tree[childrenKey] && Array.isArray(tree[childrenKey])) {
        response[childrenKey] = tree[childrenKey].map((child) => transformTreeToResponse(child, childrenKey, excludeFields));
    }
    return response;
}
/**
 * Build a nested tree from flat array
 * @param items - Flat array of items
 * @param idKey - Key for the ID field
 * @param parentKey - Key for the parent ID field
 * @param childrenKey - Key for the children array
 */
function buildTree(items, idKey = 'id', parentKey = 'parent_id', childrenKey = 'children') {
    const itemMap = {};
    const roots = [];
    // First pass: create a map of items by ID
    items.forEach(item => {
        itemMap[item[idKey]] = { ...item, [childrenKey]: [] };
    });
    // Second pass: build the tree
    items.forEach(item => {
        const id = item[idKey];
        const parentId = item[parentKey];
        // If the item has a parent and the parent exists in our map
        if (parentId && parentId !== 0 && itemMap[parentId]) {
            itemMap[parentId][childrenKey].push(itemMap[id]);
        }
        else {
            // It's a root item
            roots.push(itemMap[id]);
        }
    });
    return roots;
}
/**
 * Paginate an array
 * @param array - Array to paginate
 * @param page - Page number
 * @param limit - Items per page
 */
function paginateArray(array, page = 1, limit = 10) {
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = array.length;
    const totalPages = Math.ceil(total / limit);
    return {
        data: array.slice(startIndex, endIndex),
        pagination: {
            total,
            page,
            limit,
            totalPages,
        },
    };
}
