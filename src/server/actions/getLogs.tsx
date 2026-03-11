import { logData } from '@/mock/data/logData'
import { z } from 'zod'
import { uiAuditLogSchema, auditLogEventSchema } from '@/modules/governance/contracts/governance.contract'

type UIAuditLog = z.infer<typeof uiAuditLogSchema>
type AuditLogEvent = z.infer<typeof auditLogEventSchema>

export interface GetLogsResponse {
    data: UIAuditLog[]
    loadable: boolean
}

const getLogs = async (
    pageIndex: number = 1, 
    pageSize: number = 20, 
    filter?: string[]
): Promise<GetLogsResponse> => {
    let loadable = true
    const count = (pageIndex - 1) * pageSize
    
    // Explicitly type logData as UIAuditLog[] for mock processing
    let logs: UIAuditLog[] = logData as unknown as UIAuditLog[]
    
    if (count >= logs.length) {
        loadable = false
    }
    
    logs = logs.slice(count, pageIndex * pageSize)

    if (filter && filter.length > 0) {
        logs = logs.map((log): UIAuditLog => ({
            ...log,
            events: log.events.filter((event: AuditLogEvent) =>
                filter.includes(event.type),
            )
        }))
    }

    return {
        data: logs,
        loadable,
    }
}

export default getLogs
