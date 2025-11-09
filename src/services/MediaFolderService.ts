import { MediaFolder, MediaFile } from '../models';
import {QueryOptions, MediaFolderResponse} from '../types'
import { MediaFolderAttributes, MediaFolderCreationAttributes } from '../models/MediaFolder';
import { Op } from 'sequelize';


class MediaFolderService {
  async getAllFolders(options?: QueryOptions): Promise<MediaFolderResponse[]> {
    const { page = 1, limit = 20, filter = {} } = options || {};
    
    const folders = await MediaFolder.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      order: [['created_at', 'DESC']]
    });

    return folders.map(folder => folder.get({ plain: true }));
  }

  async getFolderById(id: number): Promise<MediaFolderResponse | null> {
    const folder = await MediaFolder.findByPk(id, {
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      include: [
        {
          model: MediaFolder,
          as: 'parent',
          attributes: ['id', 'name', 'slug', 'parent_id'],
          required: false
        },
        {
          model: MediaFolder,
          as: 'children',
          attributes: ['id', 'name', 'slug', 'color'],
          required: false
        }
      ]
    });

    if (!folder) return null;
    
    const folderResponse = folder.get({ plain: true }) as any;
    folderResponse.fullPath = this.resolveFullPath(folder);

    return folderResponse;
  }

  resolveFullPath(res: MediaFolderResponse): string {
    if(res != undefined && res.parent) {
      return `${this.resolveFullPath(res.parent)}/${res.name}`
    }
    return res.name || "";
  }

  async getFolderWithFiles(id: number): Promise<MediaFolderResponse | null> {
    const folder = await MediaFolder.findByPk(id, {
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      include: [
        {
          model: MediaFile,
          as: 'files',
          attributes: ['id', 'name', 'alt', 'mime_type', 'size', 'url'],
          required: false
        },
        {
          model: MediaFolder,
          as: 'children',
          attributes: ['id', 'name', 'slug', 'color'],
          required: false
        }
      ]
    });

    if (!folder) return null;
    
    return folder.get({ plain: true });
  }

  async getFolderHierarchy(): Promise<MediaFolderResponse[]> {
    const rootFolders = await MediaFolder.findAll({
      where: { parent_id: 0 },
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      include: [
        {
          model: MediaFolder,
          as: 'children',
          attributes: ['id', 'name', 'slug', 'color', 'parent_id'],
          required: false,
          include: [
            {
              model: MediaFolder,
              as: 'children',
              attributes: ['id', 'name', 'slug', 'color', 'parent_id'],
              required: false
            }
          ]
        }
      ],
      order: [['created_at', 'ASC']]
    });

    return rootFolders.map(folder => folder.get({ plain: true }));
  }

  async getFoldersByUser(userId: number): Promise<MediaFolderResponse[]> {
    const folders = await MediaFolder.findAll({
      where: { user_id: userId },
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      include: [
        {
          model: MediaFolder,
          as: 'parent',
          attributes: ['id', 'name', 'slug'],
          required: false
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return folders.map(folder => folder.get({ plain: true }));
  }

  async getRootFolders(userId?: number): Promise<MediaFolderResponse[]> {
    const whereClause: any = { parent_id: 0 };
    if (userId) whereClause.user_id = userId;

    const folders = await MediaFolder.findAll({
      where: whereClause,
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      order: [['created_at', 'ASC']]
    });

    return folders.map(folder => folder.get({ plain: true }));
  }

  async createFolder(data: MediaFolderCreationAttributes): Promise<MediaFolderResponse> {
    const folder = await MediaFolder.create(data);
    
    const result = folder.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    delete result.deleted_at;
    
    return result;
  }

  async updateFolder(id: number, data: Partial<MediaFolderAttributes>): Promise<MediaFolderResponse | null> {
    const folder = await MediaFolder.findByPk(id);
    
    if (!folder) return null;
    
    await folder.update(data);
    
    const result = folder.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    delete result.deleted_at;
    
    return result;
  }

  async deleteFolder(id: number): Promise<boolean> {
    const folder = await MediaFolder.findByPk(id);
    
    if (!folder) return false;
    
    // Move files to parent folder or root
    await MediaFile.update(
      { folder_id: folder.parent_id },
      { where: { folder_id: id } }
    );
    
    // Move child folders to parent folder or root
    await MediaFolder.update(
      { parent_id: folder.parent_id },
      { where: { parent_id: id } }
    );
    
    await folder.destroy();
    
    return true;
  }

  async searchFolders(query: string): Promise<MediaFolderResponse[]> {
    const folders = await MediaFolder.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { slug: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
      include: [
        {
          model: MediaFolder,
          as: 'parent',
          attributes: ['id', 'name', 'slug'],
          required: false
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return folders.map(folder => folder.get({ plain: true }));
  }
}

export default new MediaFolderService();