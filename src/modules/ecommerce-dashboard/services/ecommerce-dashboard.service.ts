import { getEcommerceDashboardRepository } from '../repositories'

export const getEcommerceDashboardData = async (organizationId?: string) => {
    const repository = getEcommerceDashboardRepository()
    return await repository.getDashboardData(organizationId)
}
