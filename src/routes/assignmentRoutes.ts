import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as assignmentController from '../controllers/assignmentController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => assignmentController.getAssignments(req, res))
  .post(roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => assignmentController.createAssignment(req, res));

router.route('/:id')
  .delete(roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => assignmentController.deleteAssignment(req, res));

export default router;