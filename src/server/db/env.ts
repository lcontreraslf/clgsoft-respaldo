import { z } from 'zod'

const envSchema = z.object({
    DATABASE_URL: z.string().min(1),
})

const result = envSchema.safeParse(process.env)

if (!result.success) {
    console.error('❌ Variables de entorno inválidas:', result.error.format())
    // En producción deberíamos lanzar error, en desarrollo podríamos solo advertir
    if (process.env.NODE_ENV === 'production') {
        throw new Error('Variables de entorno inválidas')
    }
}

export const dbEnv = result.data || { DATABASE_URL: process.env.DATABASE_URL }
