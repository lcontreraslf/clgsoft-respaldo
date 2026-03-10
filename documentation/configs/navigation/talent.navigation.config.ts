import { TALENT_HR_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const talentNavigationConfig: NavigationTree[] = [
    {
        key: 'talentHr',
        path: '',
        title: 'Talent & HR',
        translateKey: 'nav.talentHr.talentHr',
        icon: 'group',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        subMenu: [
            {
                key: 'talentHr.employees',
                path: `${TALENT_HR_PREFIX_PATH}/employees`,
                title: 'Employees',
                translateKey: 'nav.talentHr.employees',
                icon: 'group',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
            {
                key: 'talentHr.performance',
                path: `${TALENT_HR_PREFIX_PATH}/performance`,
                title: 'Performance',
                translateKey: 'nav.talentHr.performance',
                icon: 'dashboardMarketing',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
            {
                key: 'talentHr.skills',
                path: `${TALENT_HR_PREFIX_PATH}/skills`,
                title: 'Skills',
                translateKey: 'nav.talentHr.skills',
                icon: 'star',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
        ],
    },
]

export default talentNavigationConfig
