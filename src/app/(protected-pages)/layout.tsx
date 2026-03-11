'use client'
import React from 'react'
import PostLoginLayout from '@/components/layouts/PostLoginLayout'
import type { ReactNode } from 'react'

const Layout = ({ children }: { children: ReactNode }) => {
    return <PostLoginLayout>{children}</PostLoginLayout>
}

export default Layout