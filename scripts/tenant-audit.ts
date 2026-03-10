import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Carpetas objetivo a inspeccionar (Repositories y Services que toquen Drizzle)
const TARGET_DIRS = [
    path.join(__dirname, '../src/modules'),
    path.join(__dirname, '../src/server/actions')
]

// Tablas que estrictamente requieren organizationId (multi-tenant)
// Según el esquema, TODAS excepto 'organizations' y catálogos de sistema (si existen).
const TENANTED_TABLES = [
    'organizationSettings',
    'organizationMemberships',
    'auditLogs',
    // ... aquí se añadirán documents, projects, clients, etc.
]

function scanDirectory(dir: string, fileList: string[] = []): string[] {
    if (!fs.existsSync(dir)) return fileList
    const files = fs.readdirSync(dir)
    for (const file of files) {
        const filePath = path.join(dir, file)
        if (fs.statSync(filePath).isDirectory()) {
            scanDirectory(filePath, fileList)
        } else if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
            fileList.push(filePath)
        }
    }
    return fileList
}

function auditFile(filePath: string): string[] {
    const content = fs.readFileSync(filePath, 'utf-8')
    const violations: string[] = []

    // 1. Detección simplificada: Si un archivo importa 'db' y hace queries tenanted,
    // DEBE contener 'organizationId' en alguna forma de filtro u objeto.
    
    // Ignoramos archivos Mocks o definiciones
    if (filePath.includes('mock-') || filePath.includes('.types.')) return violations

    const hasDbUsage = content.includes('db.') || content.includes('dbContext.')
    if (!hasDbUsage) return violations

    // Si hace 'db.select', 'db.update', 'db.delete', 'db.query'
    const hasQuery = /db\.(select|update|delete|query)\b/.test(content) || /dbContext\.(select|update|delete|query)\b/.test(content)
    
    if (hasQuery) {
        // En un analizador real usaríamos AST (TypeScript Compiler API).
        // Por pragmatismo y performance, usamos un regex más robusto que verifique
        // el uso real de organizationId dentro de las cláusulas where o eq.
        const usesOrgId = /where:.*organizationId|eq\(.*organizationId/s.test(content)
        
        // Excepción: server/auth y scripts globales
        const isExempt = filePath.includes('auth') || filePath.includes('tenancy')
        
        if (!usesOrgId && !isExempt) {
            violations.push(`ALERTA: Posible Query sin filtro Multi-Tenant en:\n  -> ${filePath}\n  (Falta incluir 'organizationId' en el contexto de la base de datos).`)
        }
    }

    return violations
}

function runAudit() {
    console.log('🛡️ Iniciando Auditoría de Tenant (Application-Level RLS Scanner)...')
    let allViolations: string[] = []

    for (const dir of TARGET_DIRS) {
        const files = scanDirectory(dir)
        for (const file of files) {
            const violations = auditFile(file)
            allViolations = allViolations.concat(violations)
        }
    }

    if (allViolations.length > 0) {
        console.error('\n❌ SE DETECTARON POSIBLES FUGAS CROSS-TENANT (Falta RLS por código):')
        allViolations.forEach(v => console.error(v))
        console.error(`\n🚨 BUILD FALLIDO. Asegúrate de incluir y filtrar por 'organizationId' en todos los repositorios.`)
        process.exit(1)
    } else {
        console.log('✅ Auditoría de Tenant superada. Ninguna fuga cross-tenant obvia detectada.')
        process.exit(0)
    }
}

runAudit()
