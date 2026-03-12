'use client'

import TasksProvider from '@/modules/workspace/ui/projects/tasks/_components/TasksProvider'
import TaskList from '@/modules/workspace/ui/projects/tasks/_components/TaskList'
import { mapTasksToGroups } from '@/modules/workspace/ui/helpers/taskStatus'
import type { Task as TaskContract } from '@/modules/workspace/contracts/workspace.contract'
import type { ProjectMembers } from '@/modules/workspace/ui/projects/tasks/types'

type ProjectDetailsTaskProps = {
    projectId: string
    tasks: TaskContract[]
    members: ProjectMembers
}

const ProjectDetailsTask = ({
    projectId,
    tasks,
    members,
}: ProjectDetailsTaskProps) => {
    const data = mapTasksToGroups(tasks)

    return (
        <TasksProvider data={data} projectMembers={members}>
            <div className="flex flex-col gap-12">
                <TaskList projectId={projectId} />
            </div>
        </TasksProvider>
    )
}

export default ProjectDetailsTask

