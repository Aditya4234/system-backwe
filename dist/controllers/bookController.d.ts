import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
export declare const getBooks: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createBook: (req: AuthRequest, res: Response) => Promise<void>;
export declare const issueBook: (req: AuthRequest, res: Response) => Promise<void>;
export declare const returnBook: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteBook: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=bookController.d.ts.map