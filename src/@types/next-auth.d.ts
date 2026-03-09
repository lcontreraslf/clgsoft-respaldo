import { DefaultSession, DefaultUser } from 'next-auth'
import { DefaultJWT } from 'next-auth/jwt'

declare module 'next-auth' {
    interface Session {
        user: {
            id: string
            authority: string[]
            activeTenantId?: string
        } & DefaultSession['user']
    }

    interface User extends DefaultUser {
        authority: string[]
        activeTenantId?: string
    }
}

declare module 'next-auth/jwt' {
    interface JWT extends DefaultJWT {
        authority: string[]
        activeTenantId?: string
    }
}
