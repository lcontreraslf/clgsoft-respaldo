import Container from '@/components/shared/Container'
import ActivityLog from '@/app/(protected-pages)/concepts/account/activity-log/_components/ActivityLog'
import ActivityLogProvider from '@/app/(protected-pages)/concepts/account/activity-log/_components/ActivityLogProvider'
import getLogs from '@/server/actions/getLogs'
import type { Activities } from '@/app/(protected-pages)/concepts/account/activity-log/types'

export default async function AuditLogsPage() {
    const resp = await getLogs(1, 3)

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
