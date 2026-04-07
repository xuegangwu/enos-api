/**
 * Historical Data API
 * Stores and retrieves 30-day historical records for:
 * - Energy production/consumption
 * - Battery charge/discharge cycles
 * - Grid import/export
 * - Financial summaries (daily/monthly revenue)
 * - Work orders history
 * - Alerts history
 */
import express from 'express';
export declare function getDailySummaries(req: express.Request, res: express.Response): void;
export declare function getMonthlyReport(req: express.Request, res: express.Response): void;
export declare function getAlerts(req: express.Request, res: express.Response): void;
export declare function acknowledgeAlert(req: express.Request, res: express.Response): void;
export declare function getWorkOrders(req: express.Request, res: express.Response): void;
export declare function createWorkOrder(req: express.Request, res: express.Response): void;
export declare function getStats(req: express.Request, res: express.Response): void;
//# sourceMappingURL=historyController.d.ts.map