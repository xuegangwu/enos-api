/**
 * MQTT IoT Gateway — real device telemetry
 * Falls back to synthetic data when MQTT is unavailable
 */
import express from 'express';
export declare function getRealtime(req: express.Request, res: express.Response): void;
export declare function getHistory(req: express.Request, res: express.Response): void;
export declare function getStations(req: express.Request, res: express.Response): void;
export declare function getMQTTStatus(req: express.Request, res: express.Response): void;
//# sourceMappingURL=mqttController.d.ts.map