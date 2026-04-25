import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as noticeController from '../controllers/noticeController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => noticeController.getNotices(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => noticeController.createNotice(req, res));

router.route('/:id')
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => noticeController.updateNotice(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => noticeController.deleteNotice(req, res));

export default router;