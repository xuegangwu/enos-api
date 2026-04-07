/**
 * LSTM Prediction Controller — TensorFlow.js based
 * Handles: load forecast, price forecast, dispatch recommendations
 */
import express from 'express';
export declare function getLoadForecast(req: express.Request, res: express.Response): Promise<void>;
export declare function getPriceForecast(req: express.Request, res: express.Response): Promise<void>;
export declare function getDispatchRecommendations(req: express.Request, res: express.Response): Promise<void>;
export declare function getSolarForecast(req: express.Request, res: express.Response): Promise<void>;
export declare function getCombinedForecast(req: express.Request, res: express.Response): Promise<void>;
export declare function getThreeInOneForecast(req: express.Request, res: express.Response): Promise<void>;
//# sourceMappingURL=predictController.d.ts.map