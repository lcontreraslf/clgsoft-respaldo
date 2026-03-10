import TasksProvider from '@/modules/workspace/ui/projects/tasks/_components/TasksProvider'
import TasksHeader from '@/modules/workspace/ui/projects/tasks/_components/TasksHeader'
import TaskList from '@/modules/workspace/ui/projects/tasks/_components/TaskList'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { workspaceService } from '@/modules/workspace/services/workspace.service'

export default async function Page() {
    const data = await workspaceService.getTasksMock()
    const projectMembers = await workspaceService.getMembersMock()

    return (
        <TasksProvider data={data} projectMembers={projectMembers}>
            <AdaptiveCard>
                <TasksHeader />
                <div className="my-8">
                    <TaskList />
                </div>
            </AdaptiveCard>
        </TasksProvider>
    )
}
