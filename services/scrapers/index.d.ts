/**
 * 市场数据爬虫调度器
 *
 * 使用方式：
 * - 每日 16:00 运行（日前市场出清后）
 * - 每小时增量更新现货价格
 *
 * import { MarketScraperScheduler } from './services/scrapers';
 * const scheduler = new MarketScraperScheduler();
 * scheduler.runDaily();     // 每日一次
 * scheduler.runHourly();    // 每小时一次
 */
export interface ScrapeReport {
    province: string;
    jobName: string;
    status: 'success' | 'failed' | 'partial';
    recordsFetched: number;
    errorMessage?: string;
    ranAt: Date;
}
export declare class MarketScraperScheduler {
    private scrapers;
    runDaily(): Promise<ScrapeReport[]>;
    runHourly(): Promise<ScrapeReport[]>;
    getLatestRealPrice(province: 'ZJ' | 'GD' | 'SH'): Promise<(import("mongoose").Document<unknown, {}, {
        periods: string[];
        fetchedAt: NativeDate;
        verified: boolean;
        provinceName?: string | null | undefined;
        isSharpSeason?: boolean | null | undefined;
        source?: string | null | undefined;
        sourceUrl?: string | null | undefined;
        province?: "ZJ" | "GD" | "SH" | null | undefined;
        date?: string | null | undefined;
    }, {}, import("mongoose").DefaultSchemaOptions> & {
        periods: string[];
        fetchedAt: NativeDate;
        verified: boolean;
        provinceName?: string | null | undefined;
        isSharpSeason?: boolean | null | undefined;
        source?: string | null | undefined;
        sourceUrl?: string | null | undefined;
        province?: "ZJ" | "GD" | "SH" | null | undefined;
        date?: string | null | undefined;
    } & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    getTodayPrice(province: 'ZJ' | 'GD' | 'SH'): Promise<any>;
}
//# sourceMappingURL=index.d.ts.map