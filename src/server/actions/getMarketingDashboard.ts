import { logger } from '@/server/lib/logger'
import { marketingData } from '@/mock/data/dashboardData'

async function getMarketingDashboard(organizationId: string) {
    logger.info(`[Marketing Action] Consultando datos para org: ${organizationId}`)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return marketingData as any
}

export default getMarketingDashboard
