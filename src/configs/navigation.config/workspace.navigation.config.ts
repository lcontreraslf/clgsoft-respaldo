import { WORKSPACE_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const workspaceNavigationConfig: NavigationTree[] = [
    {
        key: 'workspace',
        path: '',
        title: 'Workspace',
        translateKey: 'nav.workspace.workspace',
        icon: 'dashboard',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        subMenu: [
            {
                key: 'workspace.dashboard',
                path: `${WORKSPACE_PREFIX_PATH}/dashboard`,
                title: 'Dashboard',
                translateKey: 'nav.workspace.dashboard',
                icon: 'dashboard',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                subMenu: [],
            },
            {
                key: 'workspace.projects',
                path: `${WORKSPACE_PREFIX_PATH}/projects`,
                title: 'Projects',
                translateKey: 'nav.workspace.projects',
                icon: 'dashboardProject',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [OWNER, ADMIN, MEMBER, VIEWER],
                meta: {
                    description: {
                        translateKey: 'nav.conceptsProjects.projectsDesc',
                        label: 'Manage and track projects',
                    },
                },
                subMenu: [
                    {
                        key: 'workspace.projects.scrumBoard',
                        path: `${WORKSPACE_PREFIX_PATH}/projects/scrum-board`,
                        title: 'Scrum Board',
                        translateKey: 'nav.conceptsProjects.scrumBoard',
                        icon: 'projectScrumBoard',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                    {
                        key: 'workspace.projects.projectList',
                        path: `${WORKSPACE_PREFIX_PATH}/projects/project-list`,
                        title: 'Project List',
                        translateKey: 'nav.conceptsProjects.projectList',
                        icon: 'projectList',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                    {
                        key: 'workspace.projects.projectCreate',
                        path: `${WORKSPACE_PREFIX_PATH}/projects/project-create`,
                        title: 'Crear Proyecto',
                        translateKey: 'nav.workspace.projectCreate',
                        icon: 'dashboardProject',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                    {
                        key: 'workspace.projects.projectDetails',
                        path: `${WORKSPACE_PREFIX_PATH}/projects/project-details/27`,
                        title: 'Details',
                        translateKey: 'nav.conceptsProjects.projectDetails',
                        icon: 'projectDetails',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                    {
                        key: 'workspace.projects.projectTasks',
                        path: `${WORKSPACE_PREFIX_PATH}/projects/tasks`,
                        title: 'Tasks',
                        translateKey: 'nav.conceptsProjects.projectTasks',
                        icon: 'projectTask',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                    {
                        key: 'workspace.projects.projectIssue',
                        path: `${WORKSPACE_PREFIX_PATH}/projects/tasks/1`,
                        title: 'Issue',
                        translateKey: 'nav.conceptsProjects.projectIssue',
                        icon: 'projectIssue',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [OWNER, ADMIN, MEMBER, VIEWER],
                        subMenu: [],
                    },
                ],
            },
        ],
    },
]

export default workspaceNavigationConfig
