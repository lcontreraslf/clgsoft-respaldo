'use server'

import { requireOrganizationContext, getCurrentUserContext } from '@/server/tenancy'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { createProjectSchema } from '@/modules/workspace/contracts/workspace.contract'

export async function createProject(formData: unknown) {
    const ctx = await requireOrganizationContext()
    const user = await getCurrentUserContext()

    if (!user) {
        throw new Error('Usuario no autenticado')
    }

    const rawData = formData as any
    const dataToValidate = {
        organizationId: ctx.organization.id,
        name: rawData.title,
        description: rawData.description,
        status: 'active',
    }

    const validatedData = createProjectSchema.parse(dataToValidate)

    try {
        const project = await workspaceService.createProject(ctx, validatedData, user.id)

        if (!project) {
            return { success: false, error: 'Hubo un error al crear el proyecto' }
        }

        return { success: true, project }
    } catch (error) {
        console.error('Error creating project:', error)
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Error inesperado en la base de datos' 
        }
    }
}
