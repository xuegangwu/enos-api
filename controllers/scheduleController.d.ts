/**
 * AI Schedule Engine — Peak-Valley Shaving + Economic Optimization
 * Uses LSTM forecast data to compute optimal battery dispatch schedule
 *
 * Algorithm:
 * 1. Analyze 24h load + price forecast
 * 2. Identify peak (charge) and valley (discharge) windows
 * 3. Calculate optimal battery SoC trajectory
 * 4. Compute expected savings
 * 5. Output actionable hourly schedule
 */
import express from 'express';
export declare function getSchedule(req: express.Request, res: express.Response): Promise<void>;
export declare function getRealTimeDispatch(req: express.Request, res: express.Response): Promise<void>;
//# sourceMappingURL=scheduleController.d.ts.map