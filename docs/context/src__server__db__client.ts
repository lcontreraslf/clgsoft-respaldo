import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

/**
 * Cliente de Conexión a la Base de Datos.
 * Utiliza postgres.js para un rendimiento optimizado en entornos Serverless/Node.
 */

const connectionString = process.env.DATABASE_URL!

// Para entornos edge o serverless, es posible que desees ajustar el pooling
const client = postgres(connectionString, { prepare: false })

export const db = drizzle(client, { schema })
