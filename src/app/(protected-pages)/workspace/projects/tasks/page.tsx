import TasksProvider from '@/modules/workspace/ui/projects/tasks/_components/TasksProvider'
import TasksHeader from '@/modules/workspace/ui/projects/tasks/_components/TasksHeader'
import TaskList from '@/modules/workspace/ui/projects/tasks/_components/TaskList'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { requireOrganizationContext } from '@/server/tenancy'
import type { Task as TaskContract } from '@/modules/workspace/contracts/workspace.contract'
import type { Groups, Task as UITask } from '@/modules/workspace/ui/projects/tasks/types'

/**
 * Mapper local para convertir TaskContract[] (DB) a Groups (UI)
 */
function mapTasksToGroups(tasks: TaskContract[]): Groups {
    const groups: Groups = {
        todo: [],
        doing: [],
        done: [],
    }

    tasks.forEach((task) => {
        const uiTask: UITask = {
            id: task.id,
            name: task.title,
            progress: '0%',
            priority: task.priority,
            checked: task.status === 'done',
            dueDate: null, // dueDate no existe en el schema actual de TaskContract
            assignee: {
                id: task.assigneeId ?? '',
                name: '',
                img: '',
            },
        }

        if (groups[task.status]) {
            groups[task.status].push(uiTask)
        }
    })

    return groups
}

export default async function Page() {
    const ctx = await requireOrganizationContext()
    
    // Real DB call
    const rawTasks = await workspaceService.getTasks(ctx)
    
    // Mock call (permitted for members in this phase)
    const projectMembers = await workspaceService.getMembersMock()

    const data = mapTasksToGroups(rawTasks)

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
