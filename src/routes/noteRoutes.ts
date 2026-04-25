import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as noteController from '../controllers/noteController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => noteController.getNotes(req, res))
  .post(roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => noteController.createNote(req, res));

router.route('/:id')
  .delete(roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => noteController.deleteNote(req, res));

export default router;