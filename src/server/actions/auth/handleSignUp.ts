'use server'

import type { SignUpCredential } from '@/@types/auth'
import { z } from 'zod'

const signUpSchema = z.object({
    email: z.string().email(),
    userName: z.string().min(3),
    password: z.string().min(8),
})

export const onSignUpWithCredentials = async (credentials: SignUpCredential) => {
    const { email, userName } = signUpSchema.parse(credentials)
    try {
        /** Pretend create user */
        return {
            email,
            userName,
            id: userName,
        }
    } catch (error) {
        throw error
    }
}
