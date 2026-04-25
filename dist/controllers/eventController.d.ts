import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getEvents: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createEvent: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateEvent: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteEvent: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=eventController.d.ts.map