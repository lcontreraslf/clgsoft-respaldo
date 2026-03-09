import AnalyticDashboard from '@/modules/analytics-dashboard/ui/AnalyticDashboard'
import { getAnalyticsDashboardData } from '@/modules/analytics-dashboard/services/analytics-dashboard.service'
import { requireOrganizationContext } from '@/server/tenancy'
import Container from '@/components/shared/Container'

export default async function Page() {
    const { organization } = await requireOrganizationContext()
    const data = await getAnalyticsDashboardData(organization.id)

    return (
        <Container>
            <div className="mb-6">
                <h3>Desempeño del Equipo</h3>
            </div>
            <AnalyticDashboard data={data} />
        </Container>
    )
}
