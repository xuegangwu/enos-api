/**
 * 广东电力交易中心爬虫
 *
 * 数据来源：广东电力交易中心（广东电力交易中心）
 * URL: https://www.gzpec.com.cn/
 *
 * 公开数据：
 * - 广东现货市场结算价格（日前/实时）
 * - 分时电价公示
 *
 * 注意事项：
 * - 广东有独立的现货市场（南方区域现货市场）
 * - 数据来源也可能为广州电力交易中心
 */
import { BaseScraper, MarketPriceDoc } from './baseScraper.js';
export declare class GuangdongScraper extends BaseScraper {
    name: string;
    province: "GD";
    provinceName: string;
    source: string;
    sourceUrl: string;
    fetchData(dateStr: string): Promise<any>;
    parse(raw: string, dateStr: string): Promise<MarketPriceDoc | null>;
    private buildFromPeriods;
    private buildFromSegments;
    private parseHtmlFallback;
    private buildHourPrices;
    private buildDoc;
    static getFallbackPrice(dateStr: string): MarketPriceDoc;
}
//# sourceMappingURL=guangdongScraper.d.ts.map