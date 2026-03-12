import { workspaceRepository } from '../repositories/workspace.repository'
import { activityLogger } from '@/server/logging/activity'
import type { OrganizationContext } from '@/server/tenancy'

import { projectListData, tasksData, issueData, scrumboardData } from '@/mock/data/projectsData'
import { usersData } from '@/mock/data/usersData'
import { 
    type CreateProjectDTO, 
    type CreateTaskDTO,
    type Project as ProjectContract,
    type Task as TaskContract
} from '../contracts/workspace.contract'
import type { Columns, Ticket, Member as BoardMember, Comment as BoardComment } from '../ui/projects/scrum-board/types'
import type { Groups, Task as UITask, Member as TaskMember } from '../ui/projects/tasks/types'
import type { IssueDetail } from '../ui/projects/tasks/[id]/types'

export class WorkspaceService {
    // ─── Mock-aware: Projects (reemplaza @/server/actions/getProjects) ─────────

    getProjectsMock() {
        return projectListData
    }

    // ─── Mock-aware: Scrum Board (reemplaza @/server/actions/getScrumboardData) ─

    getScrumboardDataMock(): Columns {
        const mappedData: Columns = {}
        
        type RawComment = {
            id: string
            name: string
            src: string
            message: string
            date: Date | number
        }

        type RawTicket = {
            id: string
            name: string
            description: string
            cover?: string
            members: { id: string, name: string, email: string, img: string }[]
            labels: string[]
            attachments: { id: string, name: string, src: string, size: string }[]
            comments?: RawComment[]
            dueDate?: Date | number | null
            checked?: boolean
        }

        Object.entries(scrumboardData).forEach(([key, tickets]) => {
            mappedData[key] = (tickets as RawTicket[]).map((ticket): Ticket => ({
                id: ticket.id,
                name: ticket.name,
                description: ticket.description,
                cover: ticket.cover ?? '',
                members: ticket.members,
                labels: ticket.labels,
                attachments: ticket.attachments,
                dueDate: ticket.dueDate instanceof Date 
                    ? ticket.dueDate.getTime() 
                    : (typeof ticket.dueDate === 'number' ? ticket.dueDate : null),
                comments: ticket.comments?.map((c): BoardComment => ({
                    id: c.id,
                    name: c.name,
                    src: c.src,
                    message: c.message,
                    date: c.date instanceof Date ? c.date.getTime() : (typeof c.date === 'string' ? new Date(c.date).getTime() : c.date),
                })),
            }))
        })
        return mappedData
    }

    // ─── Mock-aware: Members (reemplaza @/server/actions/getScrumboardMembers) ──

    getMembersMock(): { participantMembers: typeof usersData, allMembers: typeof usersData } {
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
        
        type RawTask = {
            id: string
            name: string
            dueDate: string | number | null
            checked: boolean
            progress: string
            priority: string
            assignee: { name: string, img: string }
        }

        Object.entries(tasksData).forEach(([key, items]) => {
            mappedData[key] = (items as RawTask[]).map((task): UITask => ({
                id: task.id,
                name: task.name,
                progress: task.progress,
                priority: task.priority,
                checked: task.checked,
                dueDate: typeof task.dueDate === 'string' ? new Date(task.dueDate).getTime() : (task.dueDate ?? null),
                assignee: {
                    id: 'mock-assignee-id', // tasksData doesn't have assignee id
                    name: task.assignee.name,
                    img: task.assignee.img
                }
            }))
        })
        return mappedData
    }

    // ─── Mock-aware: Task Detail (reemplaza @/server/actions/getTask) ───────────

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    getTaskMock(_params: { [key: string]: string | string[] | undefined }): IssueDetail {
        return {
            ticketId: issueData.ticketId,
            title: issueData.title,
            createdBy: issueData.createdBy,
            underProject: issueData.underProject,
            status: issueData.status,
            priority: issueData.priority,
            description: issueData.description,
            dueDate: issueData.dueDate,
            assignees: issueData.assignees,
            labels: issueData.labels,
            attachments: issueData.attachments,
            activity: issueData.activity,
            comments: issueData.comments.map((c: typeof issueData.comments[number]) => ({
                id: c.id,
                name: c.name,
                src: c.src,
                message: c.message,
                date: c.date instanceof Date ? c.date.toISOString() : String(c.date),
            })),
        }
    }

    // ─── Métodos con repositorio real (multi-tenant) ───────────────────────────

    async getProjects(ctx: OrganizationContext): Promise<ProjectContract[]> {
        return await workspaceRepository.getProjects(ctx.organization.id)
    }

    async getProjectById(ctx: OrganizationContext, id: string): Promise<ProjectContract | null> {
        return await workspaceRepository.getProjectById(id, ctx.organization.id)
    }

    async createProject(ctx: OrganizationContext, data: CreateProjectDTO, userId: string): Promise<ProjectContract | null> {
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

    async getTasks(ctx: OrganizationContext, projectId?: string): Promise<TaskContract[]> {
        return await workspaceRepository.getTasks(ctx.organization.id, projectId)
    }

    async getTaskById(ctx: OrganizationContext, id: string): Promise<TaskContract | null> {
        return await workspaceRepository.getTaskById(id, ctx.organization.id)
    }

    async createTask(ctx: OrganizationContext, data: CreateTaskDTO, userId: string): Promise<TaskContract | null> {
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
