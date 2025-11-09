import { MenuNode } from '../models';
import { MenuNodeAttributes, MenuNodeCreationAttributes } from '../models/MenuNode';
import { MenuNodeResponse, QueryOptions } from '../types';
import { Transaction, Op } from 'sequelize';
import { sequelize } from '../config/database';

class MenuNodeService {
  /**
   * Get all nodes for a menu
   */
  async getNodesByMenuId(menuId: number, options?: QueryOptions): Promise<MenuNodeResponse[]> {
    const { filter = {} } = options || {};
    
    const nodes = await MenuNode.findAll({
      where: { 
        menu_id: menuId,
        parent_id: 0, // Get only root nodes
        ...filter 
      },
      attributes: [
        'id', 'menu_id', 'parent_id', 'reference_id', 
        'reference_type', 'url', 'icon_font', 'position', 
        'title', 'css_class', 'target', 'has_child'
      ],
      order: [['position', 'ASC']],
      include: [
        {
          model: MenuNode,
          as: 'children',
          attributes: [
            'id', 'menu_id', 'parent_id', 'reference_id', 
            'reference_type', 'url', 'icon_font', 'position', 
            'title', 'css_class', 'target', 'has_child'
          ],
          required: false,
          order: [['position', 'ASC']],
          include: [
            {
              model: MenuNode,
              as: 'children',
              attributes: [
                'id', 'menu_id', 'parent_id', 'reference_id', 
                'reference_type', 'url', 'icon_font', 'position', 
                'title', 'css_class', 'target', 'has_child'
              ],
              required: false,
              order: [['position', 'ASC']]
            }
          ]
        }
      ]
    });

    return nodes.map(node => node.get({ plain: true }));
  }

  /**
   * Get a menu node by ID with its children
   */
  async getNodeById(id: number): Promise<MenuNodeResponse | null> {
    const node = await MenuNode.findByPk(id, {
      attributes: [
        'id', 'menu_id', 'parent_id', 'reference_id', 
        'reference_type', 'url', 'icon_font', 'position', 
        'title', 'css_class', 'target', 'has_child'
      ],
      include: [
        {
          model: MenuNode,
          as: 'children',
          attributes: [
            'id', 'menu_id', 'parent_id', 'reference_id', 
            'reference_type', 'url', 'icon_font', 'position', 
            'title', 'css_class', 'target', 'has_child'
          ],
          required: false,
          order: [['position', 'ASC']],
          include: [
            {
              model: MenuNode,
              as: 'children',
              attributes: [
                'id', 'menu_id', 'parent_id', 'reference_id', 
                'reference_type', 'url', 'icon_font', 'position', 
                'title', 'css_class', 'target', 'has_child'
              ],
              required: false,
              order: [['position', 'ASC']]
            }
          ]
        }
      ],
      order: [
        [{ model: MenuNode, as: 'children' }, 'position', 'ASC'],
        [{ model: MenuNode, as: 'children' }, { model: MenuNode, as: 'children' }, 'position', 'ASC']
      ]
    });

    if (!node) return null;
    
    return node.get({ plain: true });
  }

  /**
   * Create a new menu node
   */
  async createNode(data: MenuNodeCreationAttributes): Promise<MenuNodeResponse> {
    const t = await sequelize.transaction();
    
    try {
      // Create the node
      const node = await MenuNode.create(data, { transaction: t });
      
      // Update has_child flag on parent if needed
      if (data.parent_id > 0) {
        await this.updateParentHasChild(data.parent_id, true, t);
      }
      
      await t.commit();
      return node.get({ plain: true });
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  /**
   * Update an existing menu node
   */
  async updateNode(id: number, data: Partial<MenuNodeAttributes>): Promise<MenuNodeResponse | null> {
    const t = await sequelize.transaction();
    
    try {
      const node = await MenuNode.findByPk(id, { transaction: t });
      
      if (!node) {
        await t.rollback();
        return null;
      }
      
      // Handle parent_id change
      if (data.parent_id !== undefined && node.parent_id !== data.parent_id) {
        // Update old parent has_child flag if needed
        if (node.parent_id > 0) {
          const siblingCount = await MenuNode.count({
            where: { parent_id: node.parent_id, id: { [Op.ne]: id } },
            transaction: t
          });
          
          if (siblingCount === 0) {
            await this.updateParentHasChild(node.parent_id, false, t);
          }
        }
        
        // Update new parent has_child flag if needed
        if (data.parent_id > 0) {
          await this.updateParentHasChild(data.parent_id, true, t);
        }
      }
      
      await node.update(data, { transaction: t });
      await t.commit();
      
      return node.get({ plain: true });
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  /**
   * Delete a menu node and its children
   */
  async deleteNode(id: number): Promise<boolean> {
    const t = await sequelize.transaction();
    
    try {
      const node = await MenuNode.findByPk(id, { transaction: t });
      
      if (!node) {
        await t.rollback();
        return false;
      }
      
      // Get all children and grandchildren IDs recursively
      const allChildrenIds = await this.getAllChildrenIds(id, t);
      
      // Delete all children and grandchildren
      if (allChildrenIds.length > 0) {
        await MenuNode.destroy({
          where: { id: allChildrenIds },
          transaction: t
        });
      }
      
      // Delete the node itself
      await node.destroy({ transaction: t });
      
      // Update parent has_child flag if needed
      if (node.parent_id > 0) {
        const siblingCount = await MenuNode.count({
          where: { parent_id: node.parent_id },
          transaction: t
        });
        
        if (siblingCount === 0) {
          await this.updateParentHasChild(node.parent_id, false, t);
        }
      }
      
      await t.commit();
      return true;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  /**
   * Update position of menu nodes
   */
  async updatePositions(nodes: { id: number; position: number }[]): Promise<boolean> {
    const t = await sequelize.transaction();
    
    try {
      for (const node of nodes) {
        await MenuNode.update(
          { position: node.position },
          { 
            where: { id: node.id },
            transaction: t
          }
        );
      }
      
      await t.commit();
      return true;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  /**
   * Helper function to get all children IDs recursively
   */
  private async getAllChildrenIds(parentId: number, transaction?: Transaction): Promise<number[]> {
    const children = await MenuNode.findAll({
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

  /**
   * Helper function to update has_child flag on parent
   */
  private async updateParentHasChild(parentId: number, hasChild: boolean, transaction?: Transaction): Promise<void> {
    await MenuNode.update(
      { has_child: hasChild ? 1 : 0 },
      { 
        where: { id: parentId },
        transaction
      }
    );
  }
}

export default new MenuNodeService();