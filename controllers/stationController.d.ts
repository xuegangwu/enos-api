import { Request, Response } from 'express';
export declare const stationController: {
    getAll: (req: Request, res: Response) => void;
    getById: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
    create: (req: Request, res: Response) => void;
    update: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
    delete: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
};
//# sourceMappingURL=stationController.d.ts.map