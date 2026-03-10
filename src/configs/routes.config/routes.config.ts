import dashboardsRoute from './dashboardsRoute'
import authRoute from './authRoute'
import crmRoute from './crmRoute'
import governanceRoute from './governanceRoute'
import workspaceRoute from './workspaceRoute'
import otherRoute from './otherRoute'
import type { Routes } from '@/@types/routes'

export const protectedRoutes: Routes = {
    ...dashboardsRoute,
    ...crmRoute,
    ...governanceRoute,
    ...workspaceRoute,
    ...otherRoute,
}

export const publicRoutes: Routes = {}

export const authRoutes = authRoute
