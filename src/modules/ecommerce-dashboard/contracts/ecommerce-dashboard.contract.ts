import { z } from 'zod'

export const StatisticChartDataSchema = z.object({
    series: z.array(
        z.object({
            name: z.string(),
            data: z.array(z.number()),
        }),
    ),
    date: z.array(z.string()),
})

export const StatisticValueSchema = z.object({
    value: z.number(),
    growShrink: z.number(),
    comparePeriod: z.string(),
    chartData: StatisticChartDataSchema,
})

export const EcommerceStatisticDataSchema = z.object({
    totalProfit: z.object({
        thisWeek: StatisticValueSchema,
        thisMonth: StatisticValueSchema,
        thisYear: StatisticValueSchema,
    }),
    totalOrder: z.object({
        thisWeek: StatisticValueSchema,
        thisMonth: StatisticValueSchema,
        thisYear: StatisticValueSchema,
    }),
    totalImpression: z.object({
        thisWeek: StatisticValueSchema,
        thisMonth: StatisticValueSchema,
        thisYear: StatisticValueSchema,
    }),
})

export const SalesTargetSchema = z.object({
    thisWeek: z.object({
        target: z.number(),
        achieved: z.number(),
        percentage: z.number(),
    }),
    thisMonth: z.object({
        target: z.number(),
        achieved: z.number(),
        percentage: z.number(),
    }),
    thisYear: z.object({
        target: z.number(),
        achieved: z.number(),
        percentage: z.number(),
    }),
})

export const RecentOrderSchema = z.object({
    id: z.string(),
    date: z.string(),
    customer: z.string(),
    status: z.number(),
    paymentMehod: z.string(),
    paymentIdendifier: z.string(),
    totalAmount: z.number(),
})

export const TopProductSchema = z.object({
    id: z.string(),
    name: z.string(),
    productCode: z.string(),
    img: z.string(),
    sales: z.number(),
    growShrink: z.number(),
})

export const CustomerDemographicSchema = z.object({
    id: z.string(),
    name: z.string(),
    value: z.number(),
    coordinates: z.tuple([z.number(), z.number()]),
})

export const RevenueByChannelSchema = z.object({
    thisWeek: z.object({
        value: z.number(),
        growShrink: z.number(),
        percentage: z.object({
            onlineStore: z.number(),
            physicalStore: z.number(),
            socialMedia: z.number(),
        }),
    }),
    thisMonth: z.object({
        value: z.number(),
        growShrink: z.number(),
        percentage: z.object({
            onlineStore: z.number(),
            physicalStore: z.number(),
            socialMedia: z.number(),
        }),
    }),
    thisYear: z.object({
        value: z.number(),
        growShrink: z.number(),
        percentage: z.object({
            onlineStore: z.number(),
            physicalStore: z.number(),
            socialMedia: z.number(),
        }),
    }),
})

export type Period = 'thisMonth' | 'thisWeek' | 'thisYear'

export type StatisticCategory = 'totalProfit' | 'totalOrder' | 'totalImpression'

export type EcommerceStatisticData = z.infer<
    typeof EcommerceStatisticDataSchema
>
export type SalesTargetData = z.infer<typeof SalesTargetSchema>
export type RecentOrder = z.infer<typeof RecentOrderSchema>
export type TopProduct = z.infer<typeof TopProductSchema>
export type CustomerDemographic = z.infer<typeof CustomerDemographicSchema>
export type RevenueByChannel = z.infer<typeof RevenueByChannelSchema>

export const EcommerceDashboardDataSchema = z.object({
    statisticData: EcommerceStatisticDataSchema,
    salesTarget: SalesTargetSchema,
    recentOrders: z.array(RecentOrderSchema),
    topProduct: z.array(TopProductSchema),
    customerDemographic: z.array(CustomerDemographicSchema),
    revenueByChannel: RevenueByChannelSchema,
})

export type EcommerceDashboardData = z.infer<
    typeof EcommerceDashboardDataSchema
>
