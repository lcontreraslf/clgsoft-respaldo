import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const crmRoute: Routes = {
    '/crm/clients/list': {
        key: 'crm.clients.list',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/crm/clients/create': {
        key: 'crm.clients.create',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/crm/clients/details/[id]': {
        key: 'crm.clients.details',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
        dynamicRoute: true,
    },
    '/crm/clients/edit/[id]': {
        key: 'crm.clients.edit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
        dynamicRoute: true,
    },
}

export default crmRoute
