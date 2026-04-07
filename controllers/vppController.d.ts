import { Request, Response } from 'express';
export declare const vppController: {
    getOverview: (req: Request, res: Response) => void;
    getResources: (req: Request, res: Response) => void;
    registerResource: (req: Request, res: Response) => void;
    removeResource: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
    createDispatch: (req: Request, res: Response) => void;
    getOrders: (req: Request, res: Response) => void;
};
//# sourceMappingURL=vppController.d.ts.map