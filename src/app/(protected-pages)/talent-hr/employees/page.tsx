import Container from '@/components/shared/Container'
import RolesPermissionsUserTable from '@/app/(protected-pages)/concepts/account/roles-permissions/_components/RolesPermissionsUserTable'
import RolesPermissionsUserAction from '@/app/(protected-pages)/concepts/account/roles-permissions/_components/RolesPermissionsUserAction'
import RolesPermissionsProvider from '@/app/(protected-pages)/concepts/account/roles-permissions/_components/RolesPermissionsProvider'
import getRolesPermissionsRoles from '@/server/actions/getRolesPermissionsRoles'
import getRolesPermissionsUsers from '@/server/actions/getRolesPermissionsUsers'
import type { PageProps } from '@/@types/common'

export default async function Page({ searchParams }: PageProps) {
    const params = await searchParams

    const roleList = await getRolesPermissionsRoles()
    const userList = await getRolesPermissionsUsers(params)

    return (
        <RolesPermissionsProvider
            roleList={roleList}
            userList={userList.list}
            role={params.role as string}
            status={params.status as string}
        >
            <Container>
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3>Empleados</h3>
                        <RolesPermissionsUserAction />
                    </div>
                </div>
                <RolesPermissionsUserTable
                    userListTotal={userList.total}
                    pageIndex={
                        parseInt(params.pageIndex as string) || 1
                    }
                    pageSize={parseInt(params.pageSize as string) || 10}
                />
            </Container>
        </RolesPermissionsProvider>
    )
}
