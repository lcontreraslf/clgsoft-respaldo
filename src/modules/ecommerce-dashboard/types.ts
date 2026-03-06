import {
    Period,
    StatisticCategory,
    EcommerceDashboardData,
    EcommerceStatisticData,
    SalesTargetData,
    RecentOrder,
    TopProduct,
    CustomerDemographic,
    RevenueByChannel,
} from './contracts/ecommerce-dashboard.contract'

/**
 * Ecommerce Dashboard Types.
 * These are inferred directly from the Zod contracts to ensure a single source of truth.
 */

export type {
    Period,
    StatisticCategory,
    EcommerceDashboardData as GetEcommerceDashboardResponse,
    EcommerceStatisticData as StatisticData,
    SalesTargetData,
    RecentOrder as Order,
    TopProduct as Product,
    CustomerDemographic as CustomerDemographicData,
    RevenueByChannel as ChannelRevenue,
}
