import { MARKETING_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const marketingNavigationConfig: NavigationTree[] = [
    {
        key: 'marketing',
        path: '',
        title: 'Marketing',
        translateKey: 'nav.marketing.marketing',
        icon: 'dashboardMarketing',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        subMenu: [
            {
                key: 'marketing.leads',
                path: `${MARKETING_PREFIX_PATH}/leads`,
                title: 'Leads',
                translateKey: 'nav.marketing.leads',
                icon: 'aiImage',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
            {
                key: 'marketing.campaigns',
                path: `${MARKETING_PREFIX_PATH}/campaigns`,
                title: 'Campañas',
                translateKey: 'nav.marketing.campaigns',
                icon: 'dashboardMarketing',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
            {
                key: 'marketing.assets',
                path: `${MARKETING_PREFIX_PATH}/assets`,
                title: 'Recursos (Assets)',
                translateKey: 'nav.marketing.assets',
                icon: 'aiChat',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
        ],
    },
]

export default marketingNavigationConfig
