import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as eventController from '../controllers/eventController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => eventController.getEvents(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => eventController.createEvent(req, res));

router.route('/:id')
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => eventController.updateEvent(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => eventController.deleteEvent(req, res));

export default router;