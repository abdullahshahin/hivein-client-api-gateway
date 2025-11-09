/**
 * Generate a slug from a string
 * @param str - String to slugify
 */
export const slugify = (str: string): string => {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };
  
  /**
   * Transform an entity to a response object
   * @param entity - Database entity
   * @param excludeFields - Fields to exclude
   */
  export function transformToResponse<T extends Record<string, any>>(
    entity: T,
    excludeFields: string[] = ['created_at', 'updated_at']
  ): Partial<T> {
    if (!entity) return entity;
  
    const response: Partial<T> = { ...entity };
    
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
  export function transformTreeToResponse<T extends Record<string, any>>(
    tree: T | T[],
    childrenKey: string = 'children',
    excludeFields: string[] = ['created_at', 'updated_at']
  ): Partial<T> | Partial<T>[] {
    if (!tree) return tree;
    
    // Handle array of items
    if (Array.isArray(tree)) {
      return tree.map(item => transformTreeToResponse(item, childrenKey, excludeFields) as Partial<T>);
    }
    
    // Handle single item
    const response = transformToResponse(tree, excludeFields) as Record<string, any>;
    
    // Process children recursively if they exist
    if (tree[childrenKey] && Array.isArray(tree[childrenKey])) {
      response[childrenKey] = tree[childrenKey].map((child: T) => 
        transformTreeToResponse(child, childrenKey, excludeFields)
      );
    }
    
    return response as Partial<T>;
  }
  
  /**
   * Build a nested tree from flat array
   * @param items - Flat array of items
   * @param idKey - Key for the ID field
   * @param parentKey - Key for the parent ID field
   * @param childrenKey - Key for the children array
   */
  export function buildTree<T extends Record<string, any>>(
    items: T[],
    idKey: string = 'id',
    parentKey: string = 'parent_id',
    childrenKey: string = 'children'
  ): T[] {
    const itemMap: Record<string | number, T> = {};
    const roots: T[] = [];
  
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
      } else {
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
  export function paginateArray<T>(array: T[], page: number = 1, limit: number = 10): {
    data: T[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  } {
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