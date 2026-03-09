import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const dashboardsRoute: Routes = {
    '/dashboards/ecommerce': {
        key: 'dashboard.ecommerce',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/project': {
        key: 'dashboard.project',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/marketing': {
        key: 'dashboard.marketing',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/dashboards/analytics': {
        key: 'dashboard.analytics',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
}

export default dashboardsRoute
