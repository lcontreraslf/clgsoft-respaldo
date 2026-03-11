'use server'

import { signIn } from '@/auth'
import appConfig from '@/configs/app.config'

import { z } from 'zod'

const oauthSignInSchema = z.object({
    signInMethod: z.string().min(1),
    callbackUrl: z.string().optional(),
})

const handleOauthSignIn = async (
    method: string,
    callbackUrl?: string,
) => {
    const { signInMethod, callbackUrl: validatedCallbackUrl } = oauthSignInSchema.parse({
        signInMethod: method,
        callbackUrl,
    })
    await signIn(signInMethod, {
        redirectTo: validatedCallbackUrl || appConfig.authenticatedEntryPath,
    })
}

export default handleOauthSignIn
