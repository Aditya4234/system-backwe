import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getNotes: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createNote: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteNote: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=noteController.d.ts.map