import { projectData } from '@/mock/data/dashboardData'

const getProjectDashboard = async (organizationId: string) => {
    console.log(`[Project Action] Consultando datos para org: ${organizationId}`)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return projectData as any
}

export default getProjectDashboard
