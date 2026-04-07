/**
 * VPP Trading Engine — Market simulation + order matching
 *
 * Models a day-ahead market + real-time spot market
 * Simulates realistic electricity price dynamics
 */
import express from 'express';
export declare function getMarketData(req: express.Request, res: express.Response): void;
export declare function getMarketStats(req: express.Request, res: express.Response): void;
export declare function submitOrder(req: express.Request, res: express.Response): void;
export declare function getOrders(req: express.Request, res: express.Response): void;
export declare function cancelOrder(req: express.Request, res: express.Response): void;
export declare function getPortfolio(req: express.Request, res: express.Response): void;
export declare function getOrderBook(req: express.Request, res: express.Response): void;
//# sourceMappingURL=tradingController.d.ts.map