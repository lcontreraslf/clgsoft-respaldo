import LeadPerformance from '@/app/(protected-pages)/dashboards/marketing/_components/LeadPerformance'
import getMarketingDashboard from '@/server/actions/getMarketingDashboard'
import { requireOrganizationContext } from '@/server/tenancy'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'

export default async function Page() {
    const { organization } = await requireOrganizationContext()
    const data = await getMarketingDashboard(organization.id)

    return (
        <Container>
            <div className="mb-6">
                <h3>Gestión de Prospectos (Leads)</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2">
                    <LeadPerformance data={data.leadPerformance} />
                </div>
                <AdaptiveCard>
                    <h5>Resumen de Conversión</h5>
                    <div className="mt-4 space-y-4">
                        <div className="flex justify-between">
                            <span>Leads Totales</span>
                            <span className="font-bold">{data.kpiSummary.totalLeads.value}</span>
                        </div>
                        <div className="flex justify-between text-emerald-600">
                            <span>Tasa de Conversión</span>
                            <span className="font-bold">+{data.kpiSummary.conversionRates.value}%</span>
                        </div>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
