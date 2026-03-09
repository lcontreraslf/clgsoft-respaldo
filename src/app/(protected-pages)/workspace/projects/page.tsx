import UpcomingSchedule from '@/app/(protected-pages)/dashboards/project/_components/UpcomingSchedule'
import TaskOverview from '@/app/(protected-pages)/dashboards/project/_components/TaskOverview'
import CurrentTasks from '@/app/(protected-pages)/dashboards/project/_components/CurrentTasks'
import Schedule from '@/app/(protected-pages)/dashboards/project/_components/Schedule'
import ProjectOverview from '@/app/(protected-pages)/dashboards/project/_components/ProjectOverview'
import RecentActivity from '@/app/(protected-pages)/dashboards/project/_components/RecentActivity'
import getProjectDashboard from '@/server/actions/getProjectDashboard'

import { requireOrganizationContext } from '@/server/tenancy'

export default async function Page() {
    const { organization } = await requireOrganizationContext()
    const data = await getProjectDashboard(organization.id)

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col xl:flex-row gap-4">
                <div className="flex flex-col gap-4 flex-1 xl:max-w-[calc(100%-350px)]">
                    <ProjectOverview data={data.projectOverview} />
                    <Schedule data={data.schedule} />
                </div>
                <div>
                    <UpcomingSchedule />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="md:col-span-1 xl:col-span-1 order-1">
                    <CurrentTasks data={data.currentTasks} />
                </div>
                <div className="md:col-span-1 xl:col-span-1 order-2 xl:order-3">
                    <RecentActivity data={data.recentActivity} />
                </div>
                <div className="md:col-span-2 xl:col-span-1 order-3 xl:order-2">
                    <TaskOverview data={data.taskOverview} />
                </div>
            </div>
        </div>
    )
}
