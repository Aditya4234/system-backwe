import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as admitCardController from '../controllers/admitCardController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => admitCardController.getAdmitCards(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => admitCardController.createAdmitCard(req, res));

router.route('/student/:studentId')
  .get((req: any, res: Response) => admitCardController.getAdmitCardByStudent(req, res));

export default router;