import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getTeachers: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getTeacher: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createTeacher: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateTeacher: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteTeacher: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=teacherController.d.ts.map