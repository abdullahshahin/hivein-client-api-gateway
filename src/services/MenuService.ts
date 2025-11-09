import { Menu, MenuNode } from '../models';
import { MenuAttributes, MenuCreationAttributes } from '../models/Menu';
import { MenuResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class MenuService {
  /**
   * Get all menus with optional filtering
   */
  async getAllMenus(options?: QueryOptions): Promise<MenuResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const menus = await Menu.findAll({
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
  async getMenuById(id: number): Promise<MenuResponse | null> {
    const menu = await Menu.findByPk(id, {
      attributes: ['id', 'name', 'slug', 'status'],
      include: [
        {
          model: MenuNode,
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
              model: MenuNode,
              as: 'children',
              attributes: [
                'id', 'menu_id', 'parent_id', 'reference_id', 
                'reference_type', 'url', 'icon_font', 'position', 
                'title', 'css_class', 'target', 'has_child'
              ],
              required: false,
              include: [
                {
                  model: MenuNode,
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
        [{ model: MenuNode, as: 'nodes' }, 'position', 'ASC'],
        [{ model: MenuNode, as: 'nodes' }, { model: MenuNode, as: 'children' }, 'position', 'ASC'],
        [
          { model: MenuNode, as: 'nodes' }, 
          { model: MenuNode, as: 'children' }, 
          { model: MenuNode, as: 'children' }, 
          'position', 
          'ASC'
        ]
      ]
    });

    if (!menu) return null;
    
    return menu.get({ plain: true });
  }

  /**
   * Get menu by slug with nested nodes
   */
  async getMenuBySlug(slug: string): Promise<MenuResponse | null> {
    const menu = await Menu.findOne({
      where: { slug },
      attributes: ['id', 'name', 'slug', 'status'],
      include: [
        {
          model: MenuNode,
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
              model: MenuNode,
              as: 'children',
              attributes: [
                'id', 'menu_id', 'parent_id', 'reference_id', 
                'reference_type', 'url', 'icon_font', 'position', 
                'title', 'css_class', 'target', 'has_child'
              ],
              required: false,
              include: [
                {
                  model: MenuNode,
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
        [{ model: MenuNode, as: 'nodes' }, 'position', 'ASC'],
        [{ model: MenuNode, as: 'nodes' }, { model: MenuNode, as: 'children' }, 'position', 'ASC'],
        [
          { model: MenuNode, as: 'nodes' }, 
          { model: MenuNode, as: 'children' }, 
          { model: MenuNode, as: 'children' }, 
          'position', 
          'ASC'
        ]
      ]
    });

    if (!menu) return null;
    
    return menu.get({ plain: true });
  }

  /**
   * Create a new menu
   */
  async createMenu(data: MenuCreationAttributes): Promise<MenuResponse> {
    const menu = await Menu.create(data);
    return menu.get({ plain: true });
  }

  /**
   * Update an existing menu
   */
  async updateMenu(id: number, data: Partial<MenuAttributes>): Promise<MenuResponse | null> {
    const menu = await Menu.findByPk(id);
    
    if (!menu) return null;
    
    await menu.update(data);
    return menu.get({ plain: true });
  }

  /**
   * Delete a menu and its nodes
   */
  async deleteMenu(id: number): Promise<boolean> {
    const menu = await Menu.findByPk(id);
    
    if (!menu) return false;
    
    // Delete all related menu nodes first
    await MenuNode.destroy({ where: { menu_id: id } });
    
    // Then delete the menu
    await menu.destroy();
    
    return true;
  }

  /**
   * Search menus by name or slug
   */
  async searchMenus(query: string): Promise<MenuResponse[]> {
    const menus = await Menu.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { slug: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'name', 'slug', 'status']
    });

    return menus.map(menu => menu.get({ plain: true }));
  }
}

export default new MenuService();