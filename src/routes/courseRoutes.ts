import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as courseController from '../controllers/courseController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => courseController.getCourses(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => courseController.createCourse(req, res));

router.route('/:id')
  .get((req: any, res: Response) => courseController.getCourse(req, res))
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => courseController.updateCourse(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => courseController.deleteCourse(req, res));

export default router;