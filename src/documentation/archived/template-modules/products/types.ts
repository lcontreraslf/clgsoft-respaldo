import { z } from 'zod'
import {
    productSchema,
    createProductSchema,
    updateProductSchema,
} from './contracts/products.contract'

export type Product = z.infer<typeof productSchema>
export type CreateProductDTO = z.infer<typeof createProductSchema>
export type UpdateProductDTO = z.infer<typeof updateProductSchema>
