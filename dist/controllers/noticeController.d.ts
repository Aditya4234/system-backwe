import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getNotices: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createNotice: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateNotice: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteNotice: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=noticeController.d.ts.map