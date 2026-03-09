import { CRM_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const crmNavigationConfig: NavigationTree[] = [
    {
        key: 'crm',
        path: '',
        title: 'CRM',
        translateKey: 'nav.crm.crm',
        icon: 'customers',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        subMenu: [
            {
                key: 'crm.clients',
                path: '',
                title: 'Clientes',
                translateKey: 'nav.crm.clients',
                icon: 'customers',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [
                    {
                        key: 'crm.clients.list',
                        path: `${CRM_PREFIX_PATH}/clients/list`,
                        title: 'Lista',
                        translateKey: 'nav.conceptsCustomers.customerList',
                        icon: 'customerList',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                    {
                        key: 'crm.clients.create',
                        path: `${CRM_PREFIX_PATH}/clients/create`,
                        title: 'Crear',
                        translateKey: 'nav.conceptsCustomers.customerCreate',
                        icon: 'customerCreate',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                ],
            },
        ],
    },
]

export default crmNavigationConfig
