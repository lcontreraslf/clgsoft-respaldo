import { z } from 'zod'

/**
 * Validador de RUT chileno (módulo 11)
 */
function validateRut(rut: string): boolean {
    const clean = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase()
    if (clean.length < 2) return false

    const body = clean.slice(0, -1)
    const dv = clean.slice(-1)

    if (!/^\d+$/.test(body)) return false

    // Calcular dígito verificador
    let sum = 0
    let multiplier = 2
    for (let i = body.length - 1; i >= 0; i--) {
        sum += parseInt(body[i]) * multiplier
        multiplier = multiplier === 7 ? 2 : multiplier + 1
    }

    const remainder = 11 - (sum % 11)
    const expected =
        remainder === 11 ? '0' : remainder === 10 ? 'K' : String(remainder)

    return dv === expected
}

/**
 * Normalizador de RUT (sin puntos, con guión)
 */
function normalizeRut(rut: string): string {
    const clean = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase()
    return `${clean.slice(0, -1)}-${clean.slice(-1)}`
}

export const customerSchema = z.object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    rut: z.string().min(1, 'RUT requerido').refine(validateRut, { message: 'RUT inválido' }),
    createdAt: z.date(),
})

export const createCustomerSchema = z.object({
    organizationId: z.string().uuid(),
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    rut: z.string().min(1, 'RUT requerido').refine(validateRut, { message: 'RUT inválido' }).transform(normalizeRut),
})

export const updateCustomerSchema = z.object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    rut: z.string().refine(validateRut, { message: 'RUT inválido' }).transform(normalizeRut).optional(),
})

export type Customer = z.infer<typeof customerSchema>
export type CreateCustomerInput = z.input<typeof createCustomerSchema>
export type UpdateCustomerInput = z.input<typeof updateCustomerSchema>
