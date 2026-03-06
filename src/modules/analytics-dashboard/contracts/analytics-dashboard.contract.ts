import { z } from 'zod'

export const AnalyticsMetricSchema = z.object({
    value: z.union([z.number(), z.string()]),
    growShrink: z.number(),
})

export const AnalyticsMetricsSchema = z.object({
    visitors: AnalyticsMetricSchema,
    conversionRate: AnalyticsMetricSchema,
    adCampaignClicks: AnalyticsMetricSchema,
})

export const WebAnalyticsSchema = z.object({
    pageView: AnalyticsMetricSchema,
    avgTimeOnPage: AnalyticsMetricSchema,
    series: z.array(
        z.object({
            name: z.string(),
            data: z.array(z.number()),
        }),
    ),
    date: z.array(z.string()),
})

export const TrafficSourceSchema = z.object({
    source: z.string(),
    visits: z.number(),
    uniqueVisitors: z.number(),
    bounceRate: z.string(),
    avgSessionDuration: z.string(),
    progress: z.number(),
})

export const TopChannelSubSchema = z.object({
    id: z.string(),
    name: z.string(),
    img: z.string(),
    total: z.number(),
    percentage: z.number(),
})

export const DeviceSessionSchema = z.object({
    labels: z.array(z.string()),
    series: z.array(z.number()),
    percentage: z.array(z.number()),
})

export const TopPageSchema = z.object({
    pageUrl: z.string(),
    views: z.object({
        amount: z.number(),
        growth: z.number(),
    }),
    uniqueVisitor: z.object({
        amount: z.number(),
        growth: z.number(),
    }),
})

export const TopChannelSchema = z.object({
    visitors: z.number(),
    channels: z.array(TopChannelSubSchema),
})

const AnalyticsPeriodDataSchema = z.object({
    metrics: AnalyticsMetricsSchema,
    webAnalytic: WebAnalyticsSchema,
    traffic: z.array(TrafficSourceSchema),
    topChannel: TopChannelSchema,
    deviceSession: DeviceSessionSchema,
    topPages: z.array(TopPageSchema),
})

export type Period = 'thisMonth' | 'thisWeek' | 'thisYear'

export type AnalyticsMetricsData = z.infer<typeof AnalyticsMetricsSchema>
export type WebAnalyticsData = z.infer<typeof WebAnalyticsSchema>
export type TrafficSource = z.infer<typeof TrafficSourceSchema>
export type TopChannel = z.infer<typeof TopChannelSchema>
export type DeviceSession = z.infer<typeof DeviceSessionSchema>
export type TopPage = z.infer<typeof TopPageSchema>

export const AnalyticsDashboardDataSchema = z.object({
    thisWeek: AnalyticsPeriodDataSchema,
    thisMonth: AnalyticsPeriodDataSchema,
    thisYear: AnalyticsPeriodDataSchema,
})

export type AnalyticsDashboardData = z.infer<
    typeof AnalyticsDashboardDataSchema
>
