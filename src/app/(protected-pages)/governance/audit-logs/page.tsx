import Container from '@/components/shared/Container'
import ActivityLog from '@/modules/governance/ui/activity-log/_components/ActivityLog'
import ActivityLogProvider from '@/modules/governance/ui/activity-log/_components/ActivityLogProvider'
import { governanceService } from '@/modules/governance/services/governance.service'
import type { Activities } from '@/modules/governance/ui/activity-log/types'

interface AuditLogsPageProps {
    searchParams?: Promise<{
        pageIndex?: string
        pageSize?: string
    }>
}

export default async function AuditLogsPage({ searchParams }: AuditLogsPageProps) {
    const params = await searchParams
    const pageIndex = params?.pageIndex ? Number(params.pageIndex) : 1
    const pageSize = params?.pageSize ? Number(params.pageSize) : 3

    const resp = await governanceService.getLogsMock(pageIndex, pageSize)

    return (
        <Container>
            <div className="mb-6">
                <h3>Logs de Auditoría</h3>
                <p>Registro histórico de actividades críticas realizadas en el sistema.</p>
            </div>
            <ActivityLogProvider
                data={resp.data as Activities}
                loadable={resp.loadable}
            >
                <ActivityLog />
            </ActivityLogProvider>
        </Container>
    )
}
