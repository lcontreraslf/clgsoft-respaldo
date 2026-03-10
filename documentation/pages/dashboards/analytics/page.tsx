import AnalyticDashboard from '@/modules/analytics-dashboard/ui/AnalyticDashboard'
import { getAnalyticsDashboardData } from '@/modules/analytics-dashboard/services/analytics-dashboard.service'

import { requireOrganizationContext } from '@/server/tenancy'

export default async function Page() {
    const { organization } = await requireOrganizationContext()
    const data = await getAnalyticsDashboardData(organization.id)

    return <AnalyticDashboard data={data} />
}
