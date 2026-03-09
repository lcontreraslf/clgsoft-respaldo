import { z } from 'zod'

export const paginationSchema = z.object({
    pageIndex: z.number().int().min(1).default(1),
    pageSize: z.number().int().min(1).max(100).default(20),
    sort: z.string().optional(),
    order: z.enum(['asc', 'desc']).optional(),
})

export type PaginationParams = z.infer<typeof paginationSchema>
