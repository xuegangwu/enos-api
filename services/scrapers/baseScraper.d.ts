export interface ScrapeResult {
    success: boolean;
    recordsFetched: number;
    error?: string;
}
export declare abstract class BaseScraper {
    abstract name: string;
    abstract province: 'ZJ' | 'GD' | 'SH';
    abstract provinceName: string;
    abstract source: string;
    abstract sourceUrl: string;
    protected abstract fetchData(dateStr: string): Promise<any>;
    protected abstract parse(html: string, dateStr: string): Promise<MarketPriceDoc | null>;
    run(dateStr?: string): Promise<ScrapeResult>;
}
export interface MarketPriceDoc {
    province: string;
    provinceName: string;
    date: string;
    periods: Array<{
        hour: number;
        price: number;
        type: string;
        period: string;
    }>;
    isSharpSeason: boolean;
    source: string;
    sourceUrl: string;
    fetchedAt: Date;
    verified: boolean;
}
//# sourceMappingURL=baseScraper.d.ts.map