import { Request, Response } from 'express';
export declare function getMqttConfig(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function setMqttConfig(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getStations(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function saveTelemetry(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getHistory(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getAlerts(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function ackAlert(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getDailySummary(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=storeController.d.ts.map