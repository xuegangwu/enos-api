import mongoose from 'mongoose';
export declare const MarketPrice: mongoose.Model<{
    periods: string[];
    fetchedAt: NativeDate;
    verified: boolean;
    provinceName?: string | null | undefined;
    isSharpSeason?: boolean | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    periods: string[];
    fetchedAt: NativeDate;
    verified: boolean;
    provinceName?: string | null | undefined;
    isSharpSeason?: boolean | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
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
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    periods: string[];
    fetchedAt: NativeDate;
    verified: boolean;
    provinceName?: string | null | undefined;
    isSharpSeason?: boolean | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    periods: string[];
    fetchedAt: NativeDate;
    verified: boolean;
    provinceName?: string | null | undefined;
    isSharpSeason?: boolean | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    periods: string[];
    fetchedAt: NativeDate;
    verified: boolean;
    provinceName?: string | null | undefined;
    isSharpSeason?: boolean | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const SpotPrice: mongoose.Model<{
    fetchedAt: NativeDate;
    verified: boolean;
    segments: mongoose.Types.DocumentArray<{
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }> & {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }>;
    provinceName?: string | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
    avgPrice?: number | null | undefined;
    maxPrice?: number | null | undefined;
    minPrice?: number | null | undefined;
    marketType?: "day-ahead" | "real-time" | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    fetchedAt: NativeDate;
    verified: boolean;
    segments: mongoose.Types.DocumentArray<{
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }> & {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }>;
    provinceName?: string | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
    avgPrice?: number | null | undefined;
    maxPrice?: number | null | undefined;
    minPrice?: number | null | undefined;
    marketType?: "day-ahead" | "real-time" | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    fetchedAt: NativeDate;
    verified: boolean;
    segments: mongoose.Types.DocumentArray<{
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }> & {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }>;
    provinceName?: string | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
    avgPrice?: number | null | undefined;
    maxPrice?: number | null | undefined;
    minPrice?: number | null | undefined;
    marketType?: "day-ahead" | "real-time" | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    fetchedAt: NativeDate;
    verified: boolean;
    segments: mongoose.Types.DocumentArray<{
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }> & {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }>;
    provinceName?: string | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
    avgPrice?: number | null | undefined;
    maxPrice?: number | null | undefined;
    minPrice?: number | null | undefined;
    marketType?: "day-ahead" | "real-time" | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    fetchedAt: NativeDate;
    verified: boolean;
    segments: mongoose.Types.DocumentArray<{
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }> & {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }>;
    provinceName?: string | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
    avgPrice?: number | null | undefined;
    maxPrice?: number | null | undefined;
    minPrice?: number | null | undefined;
    marketType?: "day-ahead" | "real-time" | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    fetchedAt: NativeDate;
    verified: boolean;
    segments: mongoose.Types.DocumentArray<{
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }> & {
        price?: number | null | undefined;
        segment?: number | null | undefined;
        time?: string | null | undefined;
    }>;
    provinceName?: string | null | undefined;
    source?: string | null | undefined;
    sourceUrl?: string | null | undefined;
    province?: "ZJ" | "GD" | "SH" | null | undefined;
    date?: string | null | undefined;
    avgPrice?: number | null | undefined;
    maxPrice?: number | null | undefined;
    minPrice?: number | null | undefined;
    marketType?: "day-ahead" | "real-time" | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const ScraperLog: mongoose.Model<{
    ranAt: NativeDate;
    status?: "partial" | "success" | "failed" | null | undefined;
    province?: string | null | undefined;
    jobName?: string | null | undefined;
    recordsFetched?: number | null | undefined;
    errorMessage?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    ranAt: NativeDate;
    status?: "partial" | "success" | "failed" | null | undefined;
    province?: string | null | undefined;
    jobName?: string | null | undefined;
    recordsFetched?: number | null | undefined;
    errorMessage?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    ranAt: NativeDate;
    status?: "partial" | "success" | "failed" | null | undefined;
    province?: string | null | undefined;
    jobName?: string | null | undefined;
    recordsFetched?: number | null | undefined;
    errorMessage?: string | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    ranAt: NativeDate;
    status?: "partial" | "success" | "failed" | null | undefined;
    province?: string | null | undefined;
    jobName?: string | null | undefined;
    recordsFetched?: number | null | undefined;
    errorMessage?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    ranAt: NativeDate;
    status?: "partial" | "success" | "failed" | null | undefined;
    province?: string | null | undefined;
    jobName?: string | null | undefined;
    recordsFetched?: number | null | undefined;
    errorMessage?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    ranAt: NativeDate;
    status?: "partial" | "success" | "failed" | null | undefined;
    province?: string | null | undefined;
    jobName?: string | null | undefined;
    recordsFetched?: number | null | undefined;
    errorMessage?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=marketPrice.d.ts.map