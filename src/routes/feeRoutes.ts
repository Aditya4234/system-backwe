import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as feeController from '../controllers/feeController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => feeController.getFees(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => feeController.createFee(req, res));

router.route('/:id')
  .put(roleMiddleware('admin') as any, (req: any, res: Response) => feeController.updateFee(req, res))
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => feeController.deleteFee(req, res));

export default router;