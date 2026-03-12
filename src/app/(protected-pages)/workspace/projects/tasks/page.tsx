import TasksProvider from '@/modules/workspace/ui/projects/tasks/_components/TasksProvider'
import TasksHeader from '@/modules/workspace/ui/projects/tasks/_components/TasksHeader'
import TaskList from '@/modules/workspace/ui/projects/tasks/_components/TaskList'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { requireOrganizationContext } from '@/server/tenancy'
import {
    mapTaskStatusToUI,
    mapTaskPriorityToUI,
} from '@/modules/workspace/ui/helpers/taskStatus'
import type { Task as TaskContract } from '@/modules/workspace/contracts/workspace.contract'
import type { Groups, Task as UITask } from '@/modules/workspace/ui/projects/tasks/types'

/**
 * Mapper local: TaskContract[] (DB) → Groups (UI)
 * Usa los helpers de taskStatus para convertir claves DB a labels UI.
 * Nota: esta ruta (/workspace/projects/tasks) no tiene projectId en la URL.
 * Los tasks creados desde aquí tendrán projectId = undefined (válido en schema Zod).
 */
function mapTasksToGroups(tasks: TaskContract[]): Groups {
    const groups: Groups = {
        Pending: [],
        'In progress': [],
        Completed: [],
    }

    tasks.forEach((task) => {
        const uiStatus = mapTaskStatusToUI(task.status)
        const uiPriority = mapTaskPriorityToUI(task.priority)

        const uiTask: UITask = {
            id: task.id,
            name: task.title,
            progress: uiStatus,
            priority: uiPriority,
            checked: task.status === 'done',
            dueDate: null,
            assignee: {
                id: task.assigneeId ?? '',
                name: '',
                img: '',
            },
        }

        groups[uiStatus].push(uiTask)
    })

    return groups
}

export default async function Page() {
    const ctx = await requireOrganizationContext()

    // Real DB call — tasks de toda la organización (sin filtro de proyecto)
    const rawTasks = await workspaceService.getTasks(ctx)

    // Mock call (members en esta fase)
    const projectMembers = await workspaceService.getMembersMock()

    const data = mapTasksToGroups(rawTasks)

    return (
        <TasksProvider data={data} projectMembers={projectMembers}>
            <AdaptiveCard>
                <TasksHeader />
                <div className="my-8">
                    {/* projectId no disponible en esta ruta — tasks se crean sin proyecto */}
                    <TaskList />
                </div>
            </AdaptiveCard>
        </TasksProvider>
    )
}
