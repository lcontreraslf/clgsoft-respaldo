import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const workspaceRoute: Routes = {
    '/workspace/dashboard': {
        key: 'workspace.dashboard',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/workspace/projects': {
        key: 'workspace.projects',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/workspace/projects/scrum-board': {
        key: 'workspace.projects.scrumBoard',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/workspace/projects/project-list': {
        key: 'workspace.projects.projectList',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
    },
    '/workspace/projects/project-create': {
        key: 'workspace.projects.projectCreate',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
    },
    '/workspace/projects/project-details/[id]': {
        key: 'workspace.projects.projectDetails',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
            pageBackgroundType: 'plain',
        },
        dynamicRoute: true,
    },
    '/workspace/projects/tasks': {
        key: 'workspace.projects.projectTasks',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
    },
    '/workspace/projects/tasks/[id]': {
        key: 'workspace.projects.projectIssue',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            pageContainerType: 'contained',
        },
        dynamicRoute: true,
    },
}

export default workspaceRoute
