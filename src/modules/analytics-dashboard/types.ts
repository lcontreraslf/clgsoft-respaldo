import {
    Period,
    AnalyticsDashboardData,
    AnalyticsMetricsData,
    WebAnalyticsData,
    TrafficSource,
    TopChannel,
    DeviceSession,
    TopPage,
} from './contracts/analytics-dashboard.contract'

/**
 * Analytics Dashboard Types.
 * Inferred directly from Zod contracts.
 */

export type {
    Period,
    AnalyticsDashboardData,
    AnalyticsMetricsData as MetricsData,
    WebAnalyticsData,
    TrafficSource as TrafficData,
    TopChannel as TopChannelData,
    DeviceSession as DeviceSessionData,
    TopPage as TopPageData,
}
