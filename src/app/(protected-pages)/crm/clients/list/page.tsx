import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import CustomerListProvider from '@/modules/crm/ui/customers/customer-list/_components/CustomerListProvider'
import CustomerListTable from '@/modules/crm/ui/customers/customer-list/_components/CustomerListTable'
import CustomerListActionTools from '@/modules/crm/ui/customers/customer-list/_components/CustomerListActionTools'
import CustomersListTableTools from '@/modules/crm/ui/customers/customer-list/_components/CustomersListTableTools'
import CustomerListSelected from '@/modules/crm/ui/customers/customer-list/_components/CustomerListSelected'
import { customersService } from '@/modules/crm/services/customers.service'
import { getCurrentOrganizationContext } from '@/server/tenancy'
import { redirect } from 'next/navigation'
import type { PageProps } from '@/@types/common'

export default async function Page({ searchParams }: PageProps) {
    const params = await searchParams
    const ctx = await getCurrentOrganizationContext()
    if (!ctx) redirect('/access-denied')

    const data = await customersService.getAll(ctx, {
        limit: parseInt(params.pageSize as string) || 10,
        offset: ((parseInt(params.pageIndex as string) || 1) - 1) * (parseInt(params.pageSize as string) || 10),
        query: params.query as string | undefined,
    })

    return (
        <CustomerListProvider customerList={data.list}>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                            <h3>Clientes</h3>
                            <CustomerListActionTools />
                        </div>
                        <CustomersListTableTools />
                        <CustomerListTable
                            customerListTotal={data.total}
                            pageIndex={parseInt(params.pageIndex as string) || 1}
                            pageSize={parseInt(params.pageSize as string) || 10}
                        />
                    </div>
                </AdaptiveCard>
            </Container>
            <CustomerListSelected />
        </CustomerListProvider>
    )
}