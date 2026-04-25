import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getFees: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createFee: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateFee: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteFee: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=feeController.d.ts.map