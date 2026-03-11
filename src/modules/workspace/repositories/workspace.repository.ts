import { db } from '@/server/db'
import { projects, tasks } from '@/server/db/schema'
import { eq, and, isNull, asc, desc } from 'drizzle-orm'
import type {
    Project,
    Task,
    CreateProjectDTO,
    UpdateProjectDTO,
    CreateTaskDTO,
    UpdateTaskDTO,
} from '../types'

// ─── Mappers ──────────────────────────────────────────────────────────────────

function toProject(row: typeof projects.$inferSelect): Project {
    return {
        id: row.id,
        organizationId: row.organizationId,
        name: row.name,
        description: row.description ?? undefined,
        status: row.status as Project['status'],
        createdAt: row.createdAt,
    }
}

function toTask(row: typeof tasks.$inferSelect): Task {
    return {
        id: row.id,
        organizationId: row.organizationId,
        projectId: row.projectId ?? undefined,
        title: row.title,
        description: row.description ?? undefined,
        status: row.status as Task['status'],
        priority: row.priority as Task['priority'],
        assigneeId: undefined,
        createdAt: row.createdAt,
    }
}

// ─── Repository ───────────────────────────────────────────────────────────────

export class WorkspaceRepository {
    // ─── Projects ─────────────────────────────────────────────────────────────

    async getProjects(organizationId: string): Promise<Project[]> {
        const rows = await db.query.projects.findMany({
            where: and(
                eq(projects.organizationId, organizationId),
                isNull(projects.deletedAt),
            ),
            orderBy: asc(projects.createdAt),
        })
        return rows.map(toProject)
    }

    async getProjectById(id: string, organizationId: string): Promise<Project | null> {
        const row = await db.query.projects.findFirst({
            where: and(
                eq(projects.id, id),
                eq(projects.organizationId, organizationId),
                isNull(projects.deletedAt),
            ),
        })
        return row ? toProject(row) : null
    }

    async createProject(organizationId: string, data: CreateProjectDTO): Promise<Project> {
        const [result] = await db
            .insert(projects)
            .values({
                ...data,
                organizationId,
                status: data.status ?? 'draft',
            })
            .returning()
        return toProject(result)
    }

    async updateProject(
        id: string,
        organizationId: string,
        data: UpdateProjectDTO,
    ): Promise<Project | null> {
        const [result] = await db
            .update(projects)
            .set({ ...data, updatedAt: new Date() })
            .where(
                and(
                    eq(projects.id, id),
                    eq(projects.organizationId, organizationId),
                    isNull(projects.deletedAt),
                ),
            )
            .returning()
        return result ? toProject(result) : null
    }

    /** Soft delete — nunca borra físicamente */
    async deleteProject(id: string, organizationId: string): Promise<Project | null> {
        const [result] = await db
            .update(projects)
            .set({ deletedAt: new Date() })
            .where(
                and(
                    eq(projects.id, id),
                    eq(projects.organizationId, organizationId),
                    isNull(projects.deletedAt),
                ),
            )
            .returning()
        return result ? toProject(result) : null
    }

    // ─── Tasks ────────────────────────────────────────────────────────────────

    async getTasks(organizationId: string, projectId?: string): Promise<Task[]> {
        const rows = await db.query.tasks.findMany({
            where: and(
                eq(tasks.organizationId, organizationId),
                projectId ? eq(tasks.projectId, projectId) : undefined,
                isNull(tasks.deletedAt),
            ),
            orderBy: desc(tasks.createdAt),
        })
        return rows.map(toTask)
    }

    async getTaskById(id: string, organizationId: string): Promise<Task | null> {
        const row = await db.query.tasks.findFirst({
            where: and(
                eq(tasks.id, id),
                eq(tasks.organizationId, organizationId),
                isNull(tasks.deletedAt),
            ),
        })
        return row ? toTask(row) : null
    }

    async createTask(organizationId: string, data: CreateTaskDTO): Promise<Task> {
        const [result] = await db
            .insert(tasks)
            .values({
                ...data,
                organizationId,
                status: data.status ?? 'todo',
                priority: data.priority ?? 'medium',
            })
            .returning()
        return toTask(result)
    }

    async updateTask(
        id: string,
        organizationId: string,
        data: UpdateTaskDTO,
    ): Promise<Task | null> {
        const [result] = await db
            .update(tasks)
            .set({ ...data, updatedAt: new Date() })
            .where(
                and(
                    eq(tasks.id, id),
                    eq(tasks.organizationId, organizationId),
                    isNull(tasks.deletedAt),
                ),
            )
            .returning()
        return result ? toTask(result) : null
    }

    /** Soft delete — nunca borra físicamente */
    async deleteTask(id: string, organizationId: string): Promise<Task | null> {
        const [result] = await db
            .update(tasks)
            .set({ deletedAt: new Date() })
            .where(
                and(
                    eq(tasks.id, id),
                    eq(tasks.organizationId, organizationId),
                    isNull(tasks.deletedAt),
                ),
            )
            .returning()
        return result ? toTask(result) : null
    }
}

export const workspaceRepository = new WorkspaceRepository()
