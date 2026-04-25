import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as attendanceController from '../controllers/attendanceController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => attendanceController.getAttendanceRecords(req, res))
  .post(roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => attendanceController.markAttendance(req, res));

router.post('/bulk', roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => attendanceController.bulkMarkAttendance(req, res));

router.route('/:id')
  .put(roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => attendanceController.updateAttendance(req, res));

export default router;