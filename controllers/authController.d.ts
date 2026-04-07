/**
 * 简单用户认证系统
 * JWT token + 用户角色
 * 支持: admin / operator / viewer
 */
import express from 'express';
export declare function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction): void;
export declare function requireRole(...roles: string[]): (req: express.Request, res: express.Response, next: express.NextFunction) => void;
export declare function login(req: express.Request, res: express.Response): void;
export declare function getProfile(req: express.Request, res: express.Response): void;
export declare function listUsers(req: express.Request, res: express.Response): void;
export declare function changePassword(req: express.Request, res: express.Response): void;
//# sourceMappingURL=authController.d.ts.map