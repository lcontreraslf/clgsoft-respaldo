import { auth as nextAuth } from '@/auth'

/**
 * Technical auth context helper.
 * Bridges Auth.js with our infrastructure requirements.
 */
export const getAuthSession = async () => {
    return await nextAuth()
}

export const requireAuthSession = async () => {
    const session = await getAuthSession()
    if (!session) {
        throw new Error('Unauthorized access')
    }
    return session
}
