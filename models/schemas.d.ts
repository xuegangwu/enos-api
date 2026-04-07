import mongoose from 'mongoose';
export declare const Station: mongoose.Model<{
    createdAt: NativeDate;
    id?: string | null | undefined;
    type?: string | null | undefined;
    status?: string | null | undefined;
    name?: string | null | undefined;
    capacity?: number | null | undefined;
    installedCapacity?: number | null | undefined;
    peakPower?: number | null | undefined;
    location?: string | null | undefined;
    gridConnectionDate?: string | null | undefined;
    owner?: string | null | undefined;
    contact?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    id?: string | null | undefined;
    type?: string | null | undefined;
    status?: string | null | undefined;
    name?: string | null | undefined;
    capacity?: number | null | undefined;
    installedCapacity?: number | null | undefined;
    peakPower?: number | null | undefined;
    location?: string | null | undefined;
    gridConnectionDate?: string | null | undefined;
    owner?: string | null | undefined;
    contact?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    createdAt: NativeDate;
    id?: string | null | undefined;
    type?: string | null | undefined;
    status?: string | null | undefined;
    name?: string | null | undefined;
    capacity?: number | null | undefined;
    installedCapacity?: number | null | undefined;
    peakPower?: number | null | undefined;
    location?: string | null | undefined;
    gridConnectionDate?: string | null | undefined;
    owner?: string | null | undefined;
    contact?: string | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    id?: string | null | undefined;
    type?: string | null | undefined;
    status?: string | null | undefined;
    name?: string | null | undefined;
    capacity?: number | null | undefined;
    installedCapacity?: number | null | undefined;
    peakPower?: number | null | undefined;
    location?: string | null | undefined;
    gridConnectionDate?: string | null | undefined;
    owner?: string | null | undefined;
    contact?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    id?: string | null | undefined;
    type?: string | null | undefined;
    status?: string | null | undefined;
    name?: string | null | undefined;
    capacity?: number | null | undefined;
    installedCapacity?: number | null | undefined;
    peakPower?: number | null | undefined;
    location?: string | null | undefined;
    gridConnectionDate?: string | null | undefined;
    owner?: string | null | undefined;
    contact?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    id?: string | null | undefined;
    type?: string | null | undefined;
    status?: string | null | undefined;
    name?: string | null | undefined;
    capacity?: number | null | undefined;
    installedCapacity?: number | null | undefined;
    peakPower?: number | null | undefined;
    location?: string | null | undefined;
    gridConnectionDate?: string | null | undefined;
    owner?: string | null | undefined;
    contact?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const Telemetry: mongoose.Model<{
    ts: NativeDate;
    solar?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    stationId?: string | null | undefined;
    battery?: {
        soc?: number | null | undefined;
        temp?: number | null | undefined;
        chargeKw?: number | null | undefined;
        dischargeKw?: number | null | undefined;
    } | null | undefined;
    load?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    grid?: {
        importKw?: number | null | undefined;
        exportKw?: number | null | undefined;
    } | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    ts: NativeDate;
    solar?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    stationId?: string | null | undefined;
    battery?: {
        soc?: number | null | undefined;
        temp?: number | null | undefined;
        chargeKw?: number | null | undefined;
        dischargeKw?: number | null | undefined;
    } | null | undefined;
    load?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    grid?: {
        importKw?: number | null | undefined;
        exportKw?: number | null | undefined;
    } | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    ts: NativeDate;
    solar?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    stationId?: string | null | undefined;
    battery?: {
        soc?: number | null | undefined;
        temp?: number | null | undefined;
        chargeKw?: number | null | undefined;
        dischargeKw?: number | null | undefined;
    } | null | undefined;
    load?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    grid?: {
        importKw?: number | null | undefined;
        exportKw?: number | null | undefined;
    } | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    ts: NativeDate;
    solar?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    stationId?: string | null | undefined;
    battery?: {
        soc?: number | null | undefined;
        temp?: number | null | undefined;
        chargeKw?: number | null | undefined;
        dischargeKw?: number | null | undefined;
    } | null | undefined;
    load?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    grid?: {
        importKw?: number | null | undefined;
        exportKw?: number | null | undefined;
    } | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    ts: NativeDate;
    solar?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    stationId?: string | null | undefined;
    battery?: {
        soc?: number | null | undefined;
        temp?: number | null | undefined;
        chargeKw?: number | null | undefined;
        dischargeKw?: number | null | undefined;
    } | null | undefined;
    load?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    grid?: {
        importKw?: number | null | undefined;
        exportKw?: number | null | undefined;
    } | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    ts: NativeDate;
    solar?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    stationId?: string | null | undefined;
    battery?: {
        soc?: number | null | undefined;
        temp?: number | null | undefined;
        chargeKw?: number | null | undefined;
        dischargeKw?: number | null | undefined;
    } | null | undefined;
    load?: {
        powerKw?: number | null | undefined;
        dailyKwh?: number | null | undefined;
    } | null | undefined;
    grid?: {
        importKw?: number | null | undefined;
        exportKw?: number | null | undefined;
    } | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const Alert: mongoose.Model<{
    acknowledged: boolean;
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    level?: string | null | undefined;
    message?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    acknowledged: boolean;
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    level?: string | null | undefined;
    message?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    acknowledged: boolean;
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    level?: string | null | undefined;
    message?: string | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    acknowledged: boolean;
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    level?: string | null | undefined;
    message?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    acknowledged: boolean;
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    level?: string | null | undefined;
    message?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    acknowledged: boolean;
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    level?: string | null | undefined;
    message?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const WorkOrder: mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    id?: string | null | undefined;
    stationId?: string | null | undefined;
    status?: string | null | undefined;
    priority?: string | null | undefined;
    description?: string | null | undefined;
    stationName?: string | null | undefined;
    issueType?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    id?: string | null | undefined;
    stationId?: string | null | undefined;
    status?: string | null | undefined;
    priority?: string | null | undefined;
    description?: string | null | undefined;
    stationName?: string | null | undefined;
    issueType?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    id?: string | null | undefined;
    stationId?: string | null | undefined;
    status?: string | null | undefined;
    priority?: string | null | undefined;
    description?: string | null | undefined;
    stationName?: string | null | undefined;
    issueType?: string | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    id?: string | null | undefined;
    stationId?: string | null | undefined;
    status?: string | null | undefined;
    priority?: string | null | undefined;
    description?: string | null | undefined;
    stationName?: string | null | undefined;
    issueType?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    id?: string | null | undefined;
    stationId?: string | null | undefined;
    status?: string | null | undefined;
    priority?: string | null | undefined;
    description?: string | null | undefined;
    stationName?: string | null | undefined;
    issueType?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    id?: string | null | undefined;
    stationId?: string | null | undefined;
    status?: string | null | undefined;
    priority?: string | null | undefined;
    description?: string | null | undefined;
    stationName?: string | null | undefined;
    issueType?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const DailySummary: mongoose.Model<{
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    solarKwh?: number | null | undefined;
    loadKwh?: number | null | undefined;
    gridImportKwh?: number | null | undefined;
    gridExportKwh?: number | null | undefined;
    revenue?: number | null | undefined;
    cost?: number | null | undefined;
    date?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    solarKwh?: number | null | undefined;
    loadKwh?: number | null | undefined;
    gridImportKwh?: number | null | undefined;
    gridExportKwh?: number | null | undefined;
    revenue?: number | null | undefined;
    cost?: number | null | undefined;
    date?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    solarKwh?: number | null | undefined;
    loadKwh?: number | null | undefined;
    gridImportKwh?: number | null | undefined;
    gridExportKwh?: number | null | undefined;
    revenue?: number | null | undefined;
    cost?: number | null | undefined;
    date?: string | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    solarKwh?: number | null | undefined;
    loadKwh?: number | null | undefined;
    gridImportKwh?: number | null | undefined;
    gridExportKwh?: number | null | undefined;
    revenue?: number | null | undefined;
    cost?: number | null | undefined;
    date?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    solarKwh?: number | null | undefined;
    loadKwh?: number | null | undefined;
    gridImportKwh?: number | null | undefined;
    gridExportKwh?: number | null | undefined;
    revenue?: number | null | undefined;
    cost?: number | null | undefined;
    date?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    createdAt: NativeDate;
    stationId?: string | null | undefined;
    solarKwh?: number | null | undefined;
    loadKwh?: number | null | undefined;
    gridImportKwh?: number | null | undefined;
    gridExportKwh?: number | null | undefined;
    revenue?: number | null | undefined;
    cost?: number | null | undefined;
    date?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export declare const MqttConfig: mongoose.Model<{
    updatedAt: NativeDate;
    topics: string[];
    enabled: boolean;
    username?: string | null | undefined;
    password?: string | null | undefined;
    brokerUrl?: string | null | undefined;
    key?: string | null | undefined;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    topics: string[];
    enabled: boolean;
    username?: string | null | undefined;
    password?: string | null | undefined;
    brokerUrl?: string | null | undefined;
    key?: string | null | undefined;
}, {}, mongoose.DefaultSchemaOptions> & {
    updatedAt: NativeDate;
    topics: string[];
    enabled: boolean;
    username?: string | null | undefined;
    password?: string | null | undefined;
    brokerUrl?: string | null | undefined;
    key?: string | null | undefined;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    updatedAt: NativeDate;
    topics: string[];
    enabled: boolean;
    username?: string | null | undefined;
    password?: string | null | undefined;
    brokerUrl?: string | null | undefined;
    key?: string | null | undefined;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    updatedAt: NativeDate;
    topics: string[];
    enabled: boolean;
    username?: string | null | undefined;
    password?: string | null | undefined;
    brokerUrl?: string | null | undefined;
    key?: string | null | undefined;
}>, {}, mongoose.DefaultSchemaOptions> & mongoose.FlatRecord<{
    updatedAt: NativeDate;
    topics: string[];
    enabled: boolean;
    username?: string | null | undefined;
    password?: string | null | undefined;
    brokerUrl?: string | null | undefined;
    key?: string | null | undefined;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
//# sourceMappingURL=schemas.d.ts.map