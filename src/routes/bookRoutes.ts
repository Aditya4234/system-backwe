import { Router, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import * as bookController from '../controllers/bookController';

const router = Router();

router.use(protect as any);

router.route('/')
  .get((req: any, res: Response) => bookController.getBooks(req, res))
  .post(roleMiddleware('admin') as any, (req: any, res: Response) => bookController.createBook(req, res));

router.post('/:id/issue', roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => bookController.issueBook(req, res));
router.post('/:id/return', roleMiddleware('admin', 'teacher') as any, (req: any, res: Response) => bookController.returnBook(req, res));

router.route('/:id')
  .delete(roleMiddleware('admin') as any, (req: any, res: Response) => bookController.deleteBook(req, res));

export default router;