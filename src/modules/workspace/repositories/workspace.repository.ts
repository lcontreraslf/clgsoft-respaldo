import { db } from '@/server/db'
import { eq, and, asc } from 'drizzle-orm'

/**
 * Repositorio de Workspace.
 * Preparado para DB real con organizationId obligatorio en todas las firmas.
 * Actualmente no se invoca directamente (USE_DB=false), pero define el contrato.
 */
export class WorkspaceRepository {
    // ─── Projects ─────────────────────────────────────────────────────────────

    async getProjects(organizationId: string) {
        // TODO: implementar cuando se conecte DB
        void organizationId
        void db
        return []
    }

    async getProjectById(id: string, organizationId: string) {
        void db
        void and
        void eq
        void asc
        void id
        void organizationId
        return null
    }

    async createProject(organizationId: string, data: any) {
        void db
        void organizationId
        void data
        return null
    }

    async updateProject(id: string, organizationId: string, data: any) {
        void db
        void id
        void organizationId
        void data
        return null
    }

    async deleteProject(id: string, organizationId: string) {
        void db
        void id
        void organizationId
        return null
    }

    // ─── Tasks ────────────────────────────────────────────────────────────────

    async getTasks(organizationId: string) {
        void organizationId
        return []
    }

    async getTaskById(id: string, organizationId: string) {
        void id
        void organizationId
        return null
    }

    async createTask(organizationId: string, data: any) {
        void organizationId
        void data
        return null
    }

    async updateTask(id: string, organizationId: string, data: any) {
        void id
        void organizationId
        void data
        return null
    }

    async deleteTask(id: string, organizationId: string) {
        void id
        void organizationId
        return null
    }
}

export const workspaceRepository = new WorkspaceRepository()
