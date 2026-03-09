import { GOVERNANCE_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const governanceNavigationConfig: NavigationTree[] = [
    {
        key: 'governance',
        path: '',
        title: 'Governance',
        translateKey: 'nav.governance.governance',
        icon: 'guide',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [OWNER, ADMIN],
        subMenu: [
            {
                key: 'governance.policies',
                path: `${GOVERNANCE_PREFIX_PATH}/policies`,
                title: 'Políticas',
                translateKey: 'nav.governance.policies',
                icon: 'book',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN],
                subMenu: [],
            },
            {
                key: 'governance.compliance',
                path: `${GOVERNANCE_PREFIX_PATH}/compliance`,
                title: 'Compliance',
                translateKey: 'nav.governance.compliance',
                icon: 'check',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN],
                subMenu: [],
            },
            {
                key: 'governance.auditLogs',
                path: `${GOVERNANCE_PREFIX_PATH}/audit-logs`,
                title: 'Logs de Auditoría',
                translateKey: 'nav.governance.auditLogs',
                icon: 'list',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN],
                subMenu: [],
            },
        ],
    },
]

export default governanceNavigationConfig
