/**
 * Battery Simulator — 本地物理模型
 *
 * 模拟电池在不同工况下的:
 * - SoH (State of Health) 衰减
 * - 温度变化
 * - 循环寿命损耗
 * - 最佳充放电策略建议
 */
import express from 'express';
export declare function getModels(req: express.Request, res: express.Response): void;
export declare function runSimulation(req: express.Request, res: express.Response): void;
export declare function quickSimulate(req: express.Request, res: express.Response): void;
//# sourceMappingURL=batterySimController.d.ts.map