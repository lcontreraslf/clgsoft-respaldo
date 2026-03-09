import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const talentRoute: Routes = {
    '/talent-hr/employees': {
        key: 'talentHr.employees',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/talent-hr/performance': {
        key: 'talentHr.performance',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/talent-hr/skills': {
        key: 'talentHr.skills',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
}

export default talentRoute
