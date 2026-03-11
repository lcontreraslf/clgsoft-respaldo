import { governanceRepository } from '../repositories/governance.repository'
import type { OrganizationContext } from '@/server/tenancy'
import type { GetLogsResponse, AuditLog, UIAuditLog } from '../types'

import { logData } from '@/mock/data/logData'

export class GovernanceService {
    // ─── Mock-aware: logs de auditoría (reemplaza @/server/actions/getLogs) ───

    async getLogsMock(
        pageIndex: number = 1,
        pageSize: number = 20,
        filter?: string[],
    ): Promise<GetLogsResponse> {
        let loadable = true
        const count = (pageIndex - 1) * pageSize
        let logs = logData as UIAuditLog[]

        if (count >= logs.length) {
            loadable = false
        }

        logs = logs.slice(count, pageIndex * pageSize)

        if (filter) {
            logs = structuredClone(logs).map((log) => {
                log.events = log.events.filter((event) =>
                    filter.includes(event.type),
                )
                return log
            })
        }

        return {
            data: logs,
            loadable,
        }
    }

    // ─── Métodos con repositorio real (multi-tenant) ───────────────────────────

    async getLogs(
        ctx: OrganizationContext,
        params: {
            limit?: number
            offset?: number
            filter?: string[]
        } = {},
    ): Promise<GetLogsResponse> {
        const result = await governanceRepository.getAll({
            organizationId: ctx.organization.id,
            limit: params.limit ?? 20,
            offset: params.offset ?? 0,
            filter: params.filter,
        })

        return {
            data: result.list,
            loadable: result.list.length === (params.limit ?? 20),
        }
    }
}

export const governanceService = new GovernanceService()
