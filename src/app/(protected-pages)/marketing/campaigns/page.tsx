import RecentCampaign from '@/app/(protected-pages)/dashboards/marketing/_components/RecentCampaign'
import AdsPerformance from '@/app/(protected-pages)/dashboards/marketing/_components/AdsPerformance'
import getMarketingDashboard from '@/server/actions/getMarketingDashboard'
import { requireOrganizationContext } from '@/server/tenancy'
import Container from '@/components/shared/Container'

export default async function Page() {
    const { organization } = await requireOrganizationContext()
    const data = await getMarketingDashboard(organization.id)

    return (
        <Container>
            <div className="mb-6 flex justify-between items-center">
                <h3>Campañas Activas</h3>
            </div>
            <div className="flex flex-col gap-6">
                <RecentCampaign data={data.recentCampaign} />
                <AdsPerformance data={data.adsPerformance} />
            </div>
        </Container>
    )
}
