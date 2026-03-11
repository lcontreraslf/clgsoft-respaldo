import { auth as nextAuth } from '@/auth'

/**
 * Technical auth context helper.
 * Bridges Auth.js with our infrastructure requirements.
 */
export const getAuthSession = async () => {
    if (process.env.NODE_ENV === 'development') {
        return {
            user: {
                id: 'dev-user-id',
                name: 'Developer Admin',
                email: 'dev@clgsoft.com',
                authority: ['admin', 'owner'],
                activeTenantId: 'e530e5e4-4703-42cd-a8ad-9efc3cda0580'
            },
            expires: new Date(Date.now() + 3600 * 1000).toISOString()
        }
    }

    return await nextAuth()
}

export const requireAuthSession = async () => {
    const session = await getAuthSession()
    if (!session) {
        throw new Error('Unauthorized access')
    }
    return session
}
