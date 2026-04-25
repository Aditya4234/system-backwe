import { Router, Response, NextFunction } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as teacherController from '../controllers/teacherController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => teacherController.getTeachers(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => teacherController.createTeacher(req, res));

router.route('/:id')
  .get((req: any, res: Response) => teacherController.getTeacher(req, res))
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => teacherController.updateTeacher(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => teacherController.deleteTeacher(req, res));

export default router;