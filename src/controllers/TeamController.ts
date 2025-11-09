import { Request, Response } from 'express';
import TeamService from '../services/TeamService';

class TeamController {
  /**
   * @swagger
   * /api/teams:
   *   get:
   *     summary: Get all team members
   *     tags: [Teams]
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         description: Page number
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         description: Number of items per page
   *       - in: query
   *         name: status
   *         schema:
   *           type: string
   *         description: Filter by status
   *       - in: query
   *         name: location
   *         schema:
   *           type: string
   *         description: Filter by location
   *     responses:
   *       200:
   *         description: A list of team members
   *       500:
   *         description: Server error
   */
  async getAllTeamMembers(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, location } = req.query;
      const filter: any = {};
      
      if (status) filter.status = status;
      if (location) filter.location = location;
      
      const teamMembers = await TeamService.getAllTeamMembers({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: teamMembers
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/teams/{id}:
   *   get:
   *     summary: Get team member by ID
   *     tags: [Teams]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Team member ID
   *     responses:
   *       200:
   *         description: Team member details
   *       404:
   *         description: Team member not found
   *       500:
   *         description: Server error
   */
  async getTeamMemberById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid team member ID'
        });
        return;
      }
      
      const teamMember = await TeamService.getTeamMemberById(id);
      
      if (!teamMember) {
        res.status(404).json({
          status: 'error',
          message: 'Team member not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: teamMember
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/teams/published:
   *   get:
   *     summary: Get published team members
   *     tags: [Teams]
   *     responses:
   *       200:
   *         description: A list of published team members
   *       500:
   *         description: Server error
   */
  async getPublishedTeamMembers(req: Request, res: Response): Promise<void> {
    try {
      const teamMembers = await TeamService.getPublishedTeamMembers();
      
      res.status(200).json({
        status: 'success',
        data: teamMembers
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/teams:
   *   post:
   *     summary: Create a new team member
   *     tags: [Teams]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *                 required: true
   *               photo:
   *                 type: string
   *               title:
   *                 type: string
   *               location:
   *                 type: string
   *               socials:
   *                 type: string
   *               status:
   *                 type: string
   *               content:
   *                 type: string
   *               phone:
   *                 type: string
   *               email:
   *                 type: string
   *               address:
   *                 type: string
   *               website:
   *                 type: string
   *               description:
   *                 type: string
   *     responses:
   *       201:
   *         description: Created team member
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createTeamMember(req: Request, res: Response): Promise<void> {
    try {
      const teamMember = await TeamService.createTeamMember(req.body);
      
      res.status(201).json({
        status: 'success',
        data: teamMember,
        message: 'Team member created successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/teams/{id}:
   *   put:
   *     summary: Update a team member
   *     tags: [Teams]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Team member ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               photo:
   *                 type: string
   *               title:
   *                 type: string
   *               location:
   *                 type: string
   *               socials:
   *                 type: string
   *               status:
   *                 type: string
   *               content:
   *                 type: string
   *               phone:
   *                 type: string
   *               email:
   *                 type: string
   *               address:
   *                 type: string
   *               website:
   *                 type: string
   *               description:
   *                 type: string
   *     responses:
   *       200:
   *         description: Updated team member
   *       400:
   *         description: Bad request
   *       404:
   *         description: Team member not found
   *       500:
   *         description: Server error
   */
  async updateTeamMember(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid team member ID'
        });
        return;
      }
      
      const teamMember = await TeamService.updateTeamMember(id, req.body);
      
      if (!teamMember) {
        res.status(404).json({
          status: 'error',
          message: 'Team member not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: teamMember,
        message: 'Team member updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/teams/{id}:
   *   delete:
   *     summary: Delete a team member
   *     tags: [Teams]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Team member ID
   *     responses:
   *       200:
   *         description: Team member deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Team member not found
   *       500:
   *         description: Server error
   */
  async deleteTeamMember(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid team member ID'
        });
        return;
      }
      
      const success = await TeamService.deleteTeamMember(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Team member not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Team member deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/teams/search:
   *   get:
   *     summary: Search team members by name, title, location, or description
   *     tags: [Teams]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching team members
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchTeamMembers(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const teamMembers = await TeamService.searchTeamMembers(query);
      
      res.status(200).json({
        status: 'success',
        data: teamMembers
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new TeamController();