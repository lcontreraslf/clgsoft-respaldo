import AnalyticDashboard from '@/modules/analytics-dashboard/ui/AnalyticDashboard'
import { getAnalyticsDashboardData } from '@/modules/analytics-dashboard/services/analytics-dashboard.service'

export default async function Page() {
    const data = await getAnalyticsDashboardData()

    return <AnalyticDashboard data={data} />
}
