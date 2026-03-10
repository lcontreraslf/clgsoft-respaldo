import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import * as schema from './schema'
import { config } from 'dotenv'

config({ path: '.env.local' })

/**
 * Script de Sembrado Básico para Desarrollo Local.
 * Ejecutar con: npx tsx src/server/db/seed.ts
 */

const connectionString = process.env.DATABASE_URL!
const client = postgres(connectionString, { max: 1 })
const db = drizzle(client, { schema })

async function main() {
    console.log('🌱 Sembrando base de datos...')

    // Crear Organización de Demo
    const [org] = await db
        .insert(schema.organizations)
        .values({
            name: 'Acme Corp',
            slug: 'acme-corp',
        })
        .onConflictDoNothing()
        .returning()

    // Si la organización ya existía (onConflictDoNothing devolvió undefined), 
    // intentamos recuperarla por slug para los siguientes pasos
    const targetOrg = org || await db.query.organizations.findFirst({
        where: (organizations, { eq }) => eq(organizations.slug, 'acme-corp')
    })

    if (!targetOrg) {
        throw new Error('No se pudo encontrar o crear la organización de demo')
    }

    console.log(`✅ Organización de demo lista: ${targetOrg.name} (${targetOrg.id})`)

    // Crear Membresía de Demo (Vinculada a un id de usuario simulado de Auth.js)
    const [membership] = await db
        .insert(schema.organizationMemberships)
        .values({
            organizationId: targetOrg.id,
            userId: 'dev-user-123', // ID estático para pruebas locales
            role: 'owner',
        })
        .onConflictDoNothing()
        .returning()

    console.log(`✅ Membresía de demo lista para el usuario: dev-user-123`)

    // Crear Configuración
    await db
        .insert(schema.organizationSettings)
        .values({
            organizationId: targetOrg.id,
            branding: {
                primaryColor: '#3b82f6',
            },
            activeModules: ['ecommerce', 'analytics'],
        })
        .onConflictDoNothing()

    console.log('✅ Configuración de demo lista')

    // Crear Cliente Demo con RUT válido
    const [client_demo] = await db
        .insert(schema.clients)
        .values({
            organizationId: targetOrg.id,
            name: 'Cliente Demo SA',
            email: 'contacto@clientedemo.cl',
            rut: '76354771-K', // RUT válido, formato normalizado
            phone: '+56912345678',
            notes: 'Cliente de demostración para validar flujo CRM',
        })
        .onConflictDoNothing()
        .returning()

    if (client_demo) {
        console.log(`✅ Cliente demo creado: ${client_demo.name} (RUT: ${client_demo.rut})`)
    } else {
        console.log('ℹ️ El cliente demo ya existe')
    }

    console.log('✨ Sembrado finalizado con éxito')
    
    process.exit(0)
}

main().catch((err) => {
    console.error('❌ El sembrado falló')
    console.error(err)
    process.exit(1)
})
