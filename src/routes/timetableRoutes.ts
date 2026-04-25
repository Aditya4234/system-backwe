import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as timetableController from '../controllers/timetableController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => timetableController.getTimetable(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => timetableController.createTimetableEntry(req, res));

router.route('/:id')
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => timetableController.updateTimetableEntry(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => timetableController.deleteTimetableEntry(req, res));

export default router;