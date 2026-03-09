import dashboardsRoute from './dashboardsRoute'
import conceptsRoute from './conceptsRoute'
import uiComponentsRoute from './uiComponentsRoute'
import authRoute from './authRoute'
import authDemoRoute from './authDemoRoute'
import guideRoute from './guideRoute'
import crmRoute from './crmRoute'
import talentRoute from './talentRoute'
import marketingRoute from './marketingRoute'
import governanceRoute from './governanceRoute'
import workspaceRoute from './workspaceRoute'
// import othersRoute from './othersRoute'
import type { Routes } from '@/@types/routes'

export const protectedRoutes: Routes = {
    ...dashboardsRoute,
    ...uiComponentsRoute,
    ...authDemoRoute,
    ...conceptsRoute,
    ...guideRoute,
    ...crmRoute,
    ...talentRoute,
    ...marketingRoute,
    ...governanceRoute,
    ...workspaceRoute,
}

export const publicRoutes: Routes = {}

export const authRoutes = authRoute
