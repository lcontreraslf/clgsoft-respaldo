import dashboardsRoute from './dashboardsRoute'
import uiComponentsRoute from './uiComponentsRoute'
import authRoute from './authRoute'
import authDemoRoute from './authDemoRoute'
import guideRoute from './guideRoute'
import crmRoute from './crmRoute'
import governanceRoute from './governanceRoute'
import workspaceRoute from './workspaceRoute'
import otherRoute from './otherRoute'
import type { Routes } from '@/@types/routes'

export const protectedRoutes: Routes = {
    ...dashboardsRoute,
    ...uiComponentsRoute,
    ...authDemoRoute,
    ...guideRoute,
    ...crmRoute,
    ...governanceRoute,
    ...workspaceRoute,
    ...otherRoute,
}

export const publicRoutes: Routes = {}

export const authRoutes = authRoute
