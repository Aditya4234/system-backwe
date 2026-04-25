import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as examController from '../controllers/examController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => examController.getExams(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => examController.createExam(req, res));

router.route('/:id')
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => examController.updateExam(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => examController.deleteExam(req, res));

export default router;