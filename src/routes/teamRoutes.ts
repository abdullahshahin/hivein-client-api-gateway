import { Router } from 'express';
import TeamController from '../controllers/TeamController';
import { validateRequest } from '../middleware/validateRequest';
import { createTeamSchema, updateTeamSchema } from '../validation/TeamValidation';

const router = Router();

// Basic CRUD operations
router.get('/teams', TeamController.getAllTeamMembers);
router.get('/teams/search', TeamController.searchTeamMembers);
router.get('/teams/published', TeamController.getPublishedTeamMembers);
router.get('/teams/:id', TeamController.getTeamMemberById);
router.post('/teams', validateRequest(createTeamSchema), TeamController.createTeamMember);
router.put('/teams/:id', validateRequest(updateTeamSchema), TeamController.updateTeamMember);
router.delete('/teams/:id', TeamController.deleteTeamMember);

export default router;