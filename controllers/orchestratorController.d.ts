/**
 * Agent Orchestrator — 调度中心核心编排引擎
 *
 * 串联 4 个 Agent：
 *  1. SolarForecastAgent  — 天气 + 光伏出力预测
 *  2. PriceForecastAgent   — 电价预测（日前 + 实时）
 *  3. BatterySimAgent      — 电池模拟（SoH/温度/寿命）
 *  4. VPPStrategyAgent     — VPP 最优报价策略
 *
 * 输出完整的调度执行计划 + 风险评估
 */
import express from 'express';
export declare function runOrchestration(req: express.Request, res: express.Response): Promise<void>;
export declare function getAgentStatus(req: express.Request, res: express.Response): void;
//# sourceMappingURL=orchestratorController.d.ts.map