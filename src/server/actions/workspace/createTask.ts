'use server'

import { revalidatePath } from 'next/cache'
import { requireOrganizationContext, getCurrentUserContext } from '@/server/tenancy'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { createTaskSchema } from '@/modules/workspace/contracts/workspace.contract'
import type { Task } from '@/modules/workspace/contracts/workspace.contract'

type CreateTaskInput = {
    projectId?: string
    title: string
    description?: string
    status: 'todo' | 'doing' | 'done'
    priority: 'low' | 'medium' | 'high'
    dueDate?: string
}

type CreateTaskResult =
    | { success: true; task: Task }
    | { success: false; error: string }

export async function createTask(input: CreateTaskInput): Promise<CreateTaskResult> {
    const ctx = await requireOrganizationContext()
    const user = await getCurrentUserContext()

    if (!user) {
        return { success: false, error: 'Usuario no autenticado' }
    }

    const dataToValidate = {
        organizationId: ctx.organization.id,
        projectId: input.projectId,
        title: input.title,
        description: input.description,
        status: input.status,
        priority: input.priority,
    }

    const validatedData = createTaskSchema.parse(dataToValidate)

    try {
        const task = await workspaceService.createTask(ctx, validatedData, user.id)

        if (!task) {
            return { success: false, error: 'Error al crear la tarea' }
        }

        revalidatePath('/workspace/projects/tasks')

        return { success: true, task }
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Error inesperado',
        }
    }
}
