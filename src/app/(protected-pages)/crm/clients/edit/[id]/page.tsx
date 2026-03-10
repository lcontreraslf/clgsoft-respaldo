import CustomerEdit from '@/modules/crm/ui/customers/customer-edit/[id]/_components/CustomerEdit'
import NoUserFound from '@/assets/svg/NoUserFound'
import { customersService } from '@/modules/crm/services/customers.service'
import isEmpty from 'lodash/isEmpty'
import type { PageProps } from '@/@types/common'

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params

    const data = await customersService.getCustomerMock(params.id)

    if (isEmpty(data)) {
        return (
            <div className="h-full flex flex-col items-center justify-center">
                <NoUserFound height={280} width={280} />
                <h2 className="mt-4">No customer found!</h2>
            </div>
        )
    }

    return <CustomerEdit data={data} />
}
