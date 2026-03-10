import TasksProvider from '@/modules/workspace/ui/projects/tasks/_components/TasksProvider'
import TasksHeader from '@/modules/workspace/ui/projects/tasks/_components/TasksHeader'
import TaskList from '@/modules/workspace/ui/projects/tasks/_components/TaskList'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import getTasks from '@/server/actions/getTasks'
import getScrumboardMembers from '@/server/actions/getScrumboardMembers'

export default async function Page() {
    const data = await getTasks()
    const projectMembers = await getScrumboardMembers()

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
