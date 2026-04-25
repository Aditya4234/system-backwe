import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getTimetable: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createTimetableEntry: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateTimetableEntry: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteTimetableEntry: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=timetableController.d.ts.map