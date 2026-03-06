import { getEcommerceDashboardData } from '@/modules/ecommerce-dashboard/services/ecommerce-dashboard.service'

async function getEcommerceDashboard(organizationId: string) {
    return await getEcommerceDashboardData(organizationId)
}

export default getEcommerceDashboard
