import { db } from '../db'
import { auditLogs } from '../db/schema'
import { OrganizationContext } from '../tenancy'

/**
 * Utilidad de Registro de Actividad (Logger).
 * Proporciona una forma estandarizada de registrar logs de auditoría de negocio.
 */
export const activityLogger = {
    /**
     * Registra una nueva entrada de log de auditoría.
     */
    async log(
        ctx: OrganizationContext,
        params: {
            actorUserId: string
            action: string
            entityType: string
            entityId?: string
            metadata?: Record<string, any>
        }
    ) {
        if (process.env.USE_DB !== 'true') {
            return
        }
        try {
            await db.insert(auditLogs).values({
                organizationId: ctx.organization.id as any, // Conversión a uuid
                actorUserId: params.actorUserId,
                action: params.action,
                entityType: params.entityType,
                entityId: params.entityId,
                metadata: params.metadata,
            })
        } catch (error) {
            // Los logs técnicos permanecen en la consola/logger, los de auditoría son para el negocio
            console.error('Error al escribir el log de auditoría:', error)
        }
    }
}
