/**
 * 上海电力交易中心爬虫
 *
 * 数据来源：上海电力交易中心官网
 * URL: https://www.shatdr.com/
 *
 * 公开数据：
 * - 分时电价公示（工商业用户）
 * - 日前现货市场出清价格（公开版）
 * - 每日电网运行信息
 *
 * 上海电力交易中心公开数据页面：
 * - 分时电价：http://www.shatdr.com/col/col12139/index.html
 * - 现货市场：http://www.shatdr.com/col/col13831/index.html
 */
import { BaseScraper, MarketPriceDoc } from './baseScraper.js';
export declare class ShanghaiScraper extends BaseScraper {
    name: string;
    province: "SH";
    provinceName: string;
    source: string;
    sourceUrl: string;
    fetchData(dateStr: string): Promise<any>;
    parse(raw: string, dateStr: string): Promise<MarketPriceDoc | null>;
    private buildFromSegments;
    private buildFromPeriods;
    private parseHtmlFallback;
    private buildHourPrices;
    private buildDoc;
    static getFallbackPrice(dateStr: string): MarketPriceDoc;
}
//# sourceMappingURL=shanghaiScraper.d.ts.map