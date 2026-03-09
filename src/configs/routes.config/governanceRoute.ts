import { OWNER, ADMIN } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const governanceRoute: Routes = {
    '/governance/policies': {
        key: 'governance.policies',
        authority: [OWNER, ADMIN],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/governance/compliance': {
        key: 'governance.compliance',
        authority: [OWNER, ADMIN],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/governance/audit-logs': {
        key: 'governance.auditLogs',
        authority: [OWNER, ADMIN],
        meta: {
            pageContainerType: 'contained',
        },
    },
}

export default governanceRoute
