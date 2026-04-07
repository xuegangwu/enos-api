/**
 * 浙江电力交易中心爬虫
 *
 * 数据来源：浙江电力交易中心官网 - 日前现货市场行情
 * URL: https://zjpx.sgcc.com.cn（需验证）
 *
 * 公开数据：
 * - 日前出清价格（每15分钟96个时段）
 * - 日前/实时市场出清价格
 *
 * 注意事项：
 * - 部分数据需要登录后查看
 * - 建议每日固定时间爬取（如 16:00 前后，日前市场出清后）
 * - 爬取频率建议 ≤ 1次/小时
 */
import { BaseScraper, MarketPriceDoc } from './baseScraper.js';
export declare class ZhejiangScraper extends BaseScraper {
    name: string;
    province: "ZJ";
    provinceName: string;
    source: string;
    sourceUrl: string;
    fetchData(dateStr: string): Promise<any>;
    parse(raw: string, dateStr: string): Promise<MarketPriceDoc | null>;
    private buildFromSegments;
    private parseHtmlFallback;
    private buildDoc;
    static getFallbackPrice(dateStr: string): MarketPriceDoc;
}
//# sourceMappingURL=zhejiangScraper.d.ts.map