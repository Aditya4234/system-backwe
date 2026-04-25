import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getAttendanceRecords: (req: AuthRequest, res: Response) => Promise<void>;
export declare const markAttendance: (req: AuthRequest, res: Response) => Promise<void>;
export declare const bulkMarkAttendance: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateAttendance: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=attendanceController.d.ts.map