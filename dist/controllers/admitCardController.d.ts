import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getAdmitCards: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createAdmitCard: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getAdmitCardByStudent: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=admitCardController.d.ts.map