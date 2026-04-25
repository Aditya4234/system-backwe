import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware';
type UserRole = 'admin' | 'teacher' | 'student';
export declare const roleMiddleware: (...allowedRoles: UserRole[]) => (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=roleMiddleware.d.ts.map