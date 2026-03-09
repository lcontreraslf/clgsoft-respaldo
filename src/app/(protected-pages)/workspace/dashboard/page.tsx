import Overview from '@/app/(protected-pages)/dashboards/ecommerce/_components/Overview'
import CustomerDemographic from '@/app/(protected-pages)/dashboards/ecommerce/_components/CustomerDemographic'
import RecentOrder from '@/app/(protected-pages)/dashboards/ecommerce/_components/RecentOrder'
import SalesTarget from '@/app/(protected-pages)/dashboards/ecommerce/_components/SalesTarget'
import TopProduct from '@/app/(protected-pages)/dashboards/ecommerce/_components/TopProduct'
import RevenueByChannel from '@/app/(protected-pages)/dashboards/ecommerce/_components/RevenueByChannel'
import { getEcommerceDashboardData } from '@/modules/ecommerce-dashboard/services/ecommerce-dashboard.service'

import { requireOrganizationContext } from '@/server/tenancy'

export default async function Page() {
    const { organization } = await requireOrganizationContext()
    const data = await getEcommerceDashboardData(organization.id)
    return (
        <div>
            <div className="flex flex-col gap-4 max-w-full overflow-x-hidden">
                <div className="flex flex-col xl:flex-row gap-4">
                    <div className="flex flex-col gap-4 flex-1 xl:col-span-3">
                        <Overview data={data.statisticData} />
                        <CustomerDemographic data={data.customerDemographic} />
                    </div>
                    <div className="flex flex-col gap-4 2xl:min-w-[360px]">
                        <SalesTarget data={data.salesTarget} />
                        <TopProduct data={data.topProduct} />
                        <RevenueByChannel data={data.revenueByChannel} />
                    </div>
                </div>

                <RecentOrder data={data.recentOrders} />
            </div>
        </div>
    )
}
