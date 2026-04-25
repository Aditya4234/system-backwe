import { Router, Response, NextFunction } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as studentController from '../controllers/studentController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => studentController.getStudents(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => studentController.createStudent(req, res));

router.route('/:id')
  .get((req: any, res: Response) => studentController.getStudent(req, res))
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => studentController.updateStudent(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => studentController.deleteStudent(req, res));

export default router;