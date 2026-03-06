import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import * as schema from './schema'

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
    const [org] = await db.insert(schema.organizations).values({
        name: 'Acme Corp',
        slug: 'acme-corp',
    }).returning()

    console.log(`✅ Organización creada: ${org.name} (${org.id})`)

    // Crear Membresía de Demo (Vinculada a un id de usuario simulado de Auth.js)
    const [membership] = await db.insert(schema.organizationMemberships).values({
        organizationId: org.id,
        userId: 'dev-user-123', // ID estático para pruebas locales
        role: 'owner',
    }).returning()

    console.log(`✅ Membresía creada para el usuario: ${membership.userId}`)

    // Crear Configuración
    await db.insert(schema.organizationSettings).values({
        organizationId: org.id,
        branding: {
            primaryColor: '#3b82f6',
        },
        activeModules: ['ecommerce', 'analytics'],
    })

    console.log('✅ Configuración creada')
    console.log('✨ Sembrado finalizado con éxito')
    
    process.exit(0)
}

main().catch((err) => {
    console.error('❌ El sembrado falló')
    console.error(err)
    process.exit(1)
})
