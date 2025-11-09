import { Team } from '../models';
import { TeamAttributes, TeamCreationAttributes } from '../models/Team';
import { TeamResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class TeamService {
  /**
   * Get all team members with optional filtering
   */
  async getAllTeamMembers(options?: QueryOptions): Promise<TeamResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const teamMembers = await Team.findAll({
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
  async getTeamMemberById(id: number): Promise<TeamResponse | null> {
    const member = await Team.findByPk(id, {
      attributes: [
        'id', 'name', 'photo', 'title', 'location', 'socials', 'status',
        'content', 'phone', 'email', 'address', 'website', 'description'
      ]
    });

    if (!member) return null;
    
    const result = member.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Create a new team member
   */
  async createTeamMember(data: TeamCreationAttributes): Promise<TeamResponse> {
    const member = await Team.create(data);
    
    const result = member.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing team member
   */
  async updateTeamMember(id: number, data: Partial<TeamAttributes>): Promise<TeamResponse | null> {
    const member = await Team.findByPk(id);
    
    if (!member) return null;
    
    await member.update(data);
    
    const result = member.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a team member
   */
  async deleteTeamMember(id: number): Promise<boolean> {
    const member = await Team.findByPk(id);
    
    if (!member) return false;
    
    await member.destroy();
    
    return true;
  }

  /**
   * Get published team members
   */
  async getPublishedTeamMembers(): Promise<TeamResponse[]> {
    const members = await Team.findAll({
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
  async searchTeamMembers(query: string): Promise<TeamResponse[]> {
    const members = await Team.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { title: { [Op.like]: `%${query}%` } },
          { location: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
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
  async getTeamMembersByLocation(location: string): Promise<TeamResponse[]> {
    const members = await Team.findAll({
      where: { 
        location: { [Op.like]: `%${location}%` },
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
  async getTeamMembersByTitle(title: string): Promise<TeamResponse[]> {
    const members = await Team.findAll({
      where: { 
        title: { [Op.like]: `%${title}%` },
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
  async getTeamLeadership(): Promise<TeamResponse[]> {
    const leaderships = ['CEO', 'CTO', 'CIO', 'CFO', 'COO', 'President', 'Director', 'VP', 'Vice President', 'Manager'];
    
    const members = await Team.findAll({
      where: { 
        title: {
          [Op.or]: leaderships.map(role => ({ [Op.like]: `%${role}%` }))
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

export default new TeamService();