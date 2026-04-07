/**
 * Dynamic Price Market Controller
 * 分时电价数据 - 浙江/广东/上海
 *
 * 参考政策（2024年）：
 * - 浙江：浙价商〔2023〕222号
 * - 广东：粤发改价格〔2023〕158号
 *
 * 注意：尖峰电价仅在夏季（7-8月）和冬季（1月、12月）执行
 */
export interface TOUPeriod {
    name: string;
    nameEn: string;
    start: number;
    end: number;
    price: number;
    type: 'peak' | 'flat' | 'valley' | 'sharp';
}
export interface ProvincePricing {
    province: string;
    provinceCode: string;
    description: string;
    periods: TOUPeriod[];
    voltageSurcharge: number;
    demandSurcharge: number;
}
export declare const marketController: import("express-serve-static-core").Router;
//# sourceMappingURL=marketController.d.ts.map