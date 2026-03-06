import Overview from '@/modules/ecommerce-dashboard/ui/Overview'
import CustomerDemographic from '@/modules/ecommerce-dashboard/ui/CustomerDemographic'
import RecentOrder from '@/modules/ecommerce-dashboard/ui/RecentOrder'
import SalesTarget from '@/modules/ecommerce-dashboard/ui/SalesTarget'
import TopProduct from '@/modules/ecommerce-dashboard/ui/TopProduct'
import RevenueByChannel from '@/modules/ecommerce-dashboard/ui/RevenueByChannel'
import { getEcommerceDashboardData } from '@/modules/ecommerce-dashboard/services/ecommerce-dashboard.service'

export default async function Page() {
    const data = await getEcommerceDashboardData()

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
