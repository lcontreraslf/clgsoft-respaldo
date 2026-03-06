import { marketingData } from '@/mock/data/dashboardData'

async function getMarketingDashboard(organizationId: string) {
    console.log(`[Marketing Action] Consultando datos para org: ${organizationId}`)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return marketingData as any
}

export default getMarketingDashboard
