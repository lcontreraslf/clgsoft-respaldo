import { workspaceRepository } from '../repositories/workspace.repository'
import { activityLogger } from '@/server/logging/activity'
import type { OrganizationContext } from '@/server/tenancy'

import { projectListData, tasksData, issueData, scrumboardData } from '@/mock/data/projectsData'
import { usersData } from '@/mock/data/usersData'

export class WorkspaceService {
    // ─── Mock-aware: Projects (reemplaza @/server/actions/getProjects) ─────────

    async getProjectsMock() {
        return projectListData
    }

    // ─── Mock-aware: Scrum Board (reemplaza @/server/actions/getScrumboardData) ─

    async getScrumboardDataMock() {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return scrumboardData as any
    }

    // ─── Mock-aware: Members (reemplaza @/server/actions/getScrumboardMembers) ──

    async getMembersMock() {
        const borderMembersId = ['3', '2', '4', '7', '1', '10', '9']
        const participantMembers = usersData.filter((user) =>
            borderMembersId.includes(user.id),
        )
        return {
            participantMembers,
            allMembers: usersData,
        }
    }

    // ─── Mock-aware: Tasks (reemplaza @/server/actions/getTasks) ────────────────

    async getTasksMock() {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return tasksData as any
    }

    // ─── Mock-aware: Task Detail (reemplaza @/server/actions/getTask) ───────────

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    async getTaskMock(_params: { [key: string]: string | string[] | undefined }) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return issueData as any
    }

    // ─── Métodos con repositorio real (multi-tenant) ───────────────────────────

    async getProjects(ctx: OrganizationContext) {
        return workspaceRepository.getProjects(ctx.organization.id)
    }

    async getProjectById(ctx: OrganizationContext, id: string) {
        return workspaceRepository.getProjectById(id, ctx.organization.id)
    }

    async createProject(ctx: OrganizationContext, data: any, userId: string) {
        const project = await workspaceRepository.createProject(ctx.organization.id, data)

        if (project) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'CREATE',
                entityType: 'PROJECT',
                entityId: (project as any).id,
                metadata: { name: (project as any).name },
            })
        }

        return project
    }

    async getTasks(ctx: OrganizationContext) {
        return workspaceRepository.getTasks(ctx.organization.id)
    }

    async getTaskById(ctx: OrganizationContext, id: string) {
        return workspaceRepository.getTaskById(id, ctx.organization.id)
    }

    async createTask(ctx: OrganizationContext, data: any, userId: string) {
        const task = await workspaceRepository.createTask(ctx.organization.id, data)

        if (task) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'CREATE',
                entityType: 'TASK',
                entityId: (task as any).id,
                metadata: { title: (task as any).title },
            })
        }

        return task
    }
}

export const workspaceService = new WorkspaceService()
