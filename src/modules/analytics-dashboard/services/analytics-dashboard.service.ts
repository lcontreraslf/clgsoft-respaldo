import { analyticsDashboardRepository } from '../repositories/analytics-dashboard.repository'
import type { AnalyticsDashboardData } from '../contracts/analytics-dashboard.contract'

export const getAnalyticsDashboardData =
    async (organizationId: string): Promise<AnalyticsDashboardData> => {
        return analyticsDashboardRepository.getDashboardData(organizationId)
    }
