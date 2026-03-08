import { lazy } from 'react'
import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const conceptsRoute: Routes = {
    '/concepts/ai/chat': {
        key: 'concepts.ai.chat',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/ai/image': {
        key: 'concepts.ai.image',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/projects/scrum-board': {
        key: 'concepts.projects.scrumBoard',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/projects/project-list': {
        key: 'concepts.projects.projectList',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/projects/tasks': {
        key: 'concepts.projects.projectTasks',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/projects/project-details/[slug]': {
        key: 'concepts.projects.projectDetails',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
        dynamicRoute: true,
    },
    '/concepts/projects/tasks/[slug]': {
        key: 'concepts.projects.projectIssue',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
        dynamicRoute: true,
    },
    '/concepts/customers/customer-list': {
        key: 'concepts.customers.customerList',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
    },
    '/concepts/customers/customer-edit/[slug]': {
        key: 'concepts.customers.customerEdit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Edit customer',
                description:
                    'Manage customer details, purchase history, and preferences.',
                contained: true,
            },
            footer: false,
        },
        dynamicRoute: true,
    },
    '/concepts/customers/customer-create': {
        key: 'concepts.customers.customerCreate',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Create customer',
                description:
                    'Manage customer details, track purchases, and update preferences easily.',
                contained: true,
            },
            footer: false,
        },
    },
    '/concepts/customers/customer-details/[slug]': {
        key: 'concepts.customers.customerDetails',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
        dynamicRoute: true,
    },
    '/concepts/products/product-list': {
        key: 'concepts.products.productList',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
    },
    '/concepts/products/product-edit/[slug]': {
        key: 'concepts.products.productEdit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Edit product',
                description:
                    'Quickly manage product details, stock, and availability.',
                contained: true,
            },
            footer: false,
        },
        dynamicRoute: true,
    },
    '/concepts/products/product-create': {
        key: 'concepts.products.productCreate',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Create product',
                description:
                    'Quickly add products to your inventory. Enter key details, manage stock, and set availability.',
                contained: true,
            },
            footer: false,
        },
    },
    '/concepts/orders/order-list': {
        key: 'concepts.orders.orderList',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/orders/order-create': {
        key: 'concepts.orders.orderCreate',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Create order',
                contained: true,
                description:
                    'Create new customer orders quickly and accurately',
            },
            footer: false,
        },
    },
    '/concepts/orders/order-edit/[slug]': {
        key: 'concepts.orders.orderEdit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Edit order',
                contained: true,
                description: 'Manage and track orders efficiently',
            },
            footer: false,
        },
        dynamicRoute: true,
    },
    '/concepts/orders/order-details/[slug]': {
        key: 'concepts.orders.orderDetails',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                contained: true,
                title: lazy(
                    () =>
                        import(
                            '@/app/(protected-pages)/concepts/orders/order-details/[id]/_components/OrderDetailHeader'
                        ),
                ),
                extraHeader: lazy(
                    () =>
                        import(
                            '@/app/(protected-pages)/concepts/orders/order-details/[id]/_components/OrderDetailHeaderExtra'
                        ),
                ),
            },
            pageContainerType: 'contained',
        },
        dynamicRoute: true,
    },
    '/concepts/account/settings': {
        key: 'concepts.account.settings',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            header: {
                title: 'Settings',
            },
            pageContainerType: 'contained',
        },
    },
    '/concepts/account/activity-log': {
        key: 'concepts.account.activityLog',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/account/pricing': {
        key: 'concepts.account.pricing',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/account/roles-permissions': {
        key: 'concepts.account.rolesPermissions',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/help-center/support-hub': {
        key: 'concepts.helpCenter.supportHub',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'gutterless',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/help-center/article/[slug]': {
        key: 'concepts.helpCenter.article',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        dynamicRoute: true,
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/help-center/edit-article/[slug]': {
        key: 'concepts.helpCenter.editArticle',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        dynamicRoute: true,
        meta: {
            pageBackgroundType: 'plain',
            footer: false,
        },
    },
    '/concepts/help-center/manage-article': {
        key: 'concepts.helpCenter.manageArticle',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageBackgroundType: 'plain',
            footer: false,
        },
    },
    '/concepts/file-manager': {
        key: 'concepts.fileManager',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/calendar': {
        key: 'concepts.calendar',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/concepts/mail': {
        key: 'concepts.mail',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/concepts/chat': {
        key: 'concepts.chat',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
}

export default conceptsRoute
