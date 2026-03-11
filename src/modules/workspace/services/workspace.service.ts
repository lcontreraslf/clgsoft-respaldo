import { workspaceRepository } from '../repositories/workspace.repository'
import { activityLogger } from '@/server/logging/activity'
import type { OrganizationContext } from '@/server/tenancy'

import { projectListData, tasksData, issueData, scrumboardData } from '@/mock/data/projectsData'
import { usersData } from '@/mock/data/usersData'
import { 
    type CreateProjectDTO, 
    type CreateTaskDTO,
    type Project,
    type Task
} from '../contracts/workspace.contract'
import type { Columns, Ticket } from '../ui/projects/scrum-board/types'
import type { Groups } from '../ui/projects/tasks/types'
import type { IssueDetail } from '../ui/projects/tasks/[id]/types'

export class WorkspaceService {
    // ─── Mock-aware: Projects (reemplaza @/server/actions/getProjects) ─────────

    getProjectsMock() {
        return projectListData
    }

    // ─── Mock-aware: Scrum Board (reemplaza @/server/actions/getScrumboardData) ─

    getScrumboardDataMock(): Columns {
        const mappedData: Columns = {}
        Object.entries(scrumboardData).forEach(([key, tickets]) => {
            mappedData[key] = (tickets as any[]).map((ticket) => ({
                ...ticket,
                dueDate: ticket.dueDate instanceof Date ? (ticket.dueDate as Date).getTime() : ticket.dueDate,
                comments: ticket.comments?.map((c: any) => ({
                    ...c,
                    date: c.date instanceof Date ? (c.date as Date).getTime() : c.date,
                })),
            })) as Ticket[]
        })
        return mappedData
    }

    // ─── Mock-aware: Members (reemplaza @/server/actions/getScrumboardMembers) ──

    getMembersMock() {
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

    getTasksMock(): Groups {
        const mappedData: Groups = {}
        Object.entries(tasksData).forEach(([key, items]) => {
            mappedData[key] = (items as any[]).map((task) => ({
                ...task,
                dueDate: typeof task.dueDate === 'string' ? new Date(task.dueDate).getTime() : task.dueDate,
            }))
        })
        return mappedData
    }

    // ─── Mock-aware: Task Detail (reemplaza @/server/actions/getTask) ───────────

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getTaskMock(_params: { [key: string]: string | string[] | undefined }): IssueDetail {
        return {
            ...issueData,
            comments: issueData.comments.map((c: any) => ({
                ...c,
                date: c.date instanceof Date ? (c.date as Date).toISOString() : String(c.date),
            })),
        } as unknown as IssueDetail
    }

    // ─── Métodos con repositorio real (multi-tenant) ───────────────────────────

    async getProjects(ctx: OrganizationContext) {
        return workspaceRepository.getProjects(ctx.organization.id)
    }

    async getProjectById(ctx: OrganizationContext, id: string) {
        return workspaceRepository.getProjectById(id, ctx.organization.id)
    }

    async createProject(ctx: OrganizationContext, data: CreateProjectDTO, userId: string) {
        const project = await workspaceRepository.createProject(ctx.organization.id, data)

        if (project) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'CREATE',
                entityType: 'PROJECT',
                entityId: project.id,
                metadata: { name: project.name },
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

    async createTask(ctx: OrganizationContext, data: CreateTaskDTO, userId: string) {
        const task = await workspaceRepository.createTask(ctx.organization.id, data)

        if (task) {
            await activityLogger.log(ctx, {
                actorUserId: userId,
                action: 'CREATE',
                entityType: 'TASK',
                entityId: task.id,
                metadata: { title: task.title },
            })
        }

        return task
    }
}

export const workspaceService = new WorkspaceService()
