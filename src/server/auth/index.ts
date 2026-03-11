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
                activeTenantId: '00000000-0000-0000-0000-000000000001'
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
