// Task status and priority mapping helpers
// Bridges the gap between DB/contract values and UI display values

// ─── Types ────────────────────────────────────────────────────────────────────

export type TaskStatusDB = 'todo' | 'doing' | 'done'
export type TaskStatusUI = 'Pending' | 'In progress' | 'Completed'

export type TaskPriorityDB = 'low' | 'medium' | 'high'
export type TaskPriorityUI = 'Low' | 'Medium' | 'High'

// ─── Mapping objects ──────────────────────────────────────────────────────────

const STATUS_DB_TO_UI: Record<TaskStatusDB, TaskStatusUI> = {
    todo: 'Pending',
    doing: 'In progress',
    done: 'Completed',
}

const STATUS_UI_TO_DB: Record<TaskStatusUI, TaskStatusDB> = {
    Pending: 'todo',
    'In progress': 'doing',
    Completed: 'done',
}

const PRIORITY_DB_TO_UI: Record<TaskPriorityDB, TaskPriorityUI> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
}

const PRIORITY_UI_TO_DB: Record<TaskPriorityUI, TaskPriorityDB> = {
    Low: 'low',
    Medium: 'medium',
    High: 'high',
}

// ─── Functions ────────────────────────────────────────────────────────────────

/** Maps a DB task status value to its UI display label */
export function mapTaskStatusToUI(status: TaskStatusDB): TaskStatusUI {
    return STATUS_DB_TO_UI[status]
}

/** Maps a UI task status label back to its DB value */
export function mapTaskStatusToDB(status: TaskStatusUI): TaskStatusDB {
    return STATUS_UI_TO_DB[status]
}

/** Maps a DB task priority value to its UI display label */
export function mapTaskPriorityToUI(priority: TaskPriorityDB): TaskPriorityUI {
    return PRIORITY_DB_TO_UI[priority]
}

/** Maps a UI task priority label back to its DB value */
export function mapTaskPriorityToDB(priority: TaskPriorityUI): TaskPriorityDB {
    return PRIORITY_UI_TO_DB[priority]
}

// ─── Mapper Groups ────────────────────────────────────────────────────────────

import type { Groups, Task as UITask } from '../projects/tasks/types'
import type { Task as TaskContract } from '../../contracts/workspace.contract'

/**
 * Mapper: TaskContract[] (DB) → Groups (UI)
 */
export function mapTasksToGroups(tasks: TaskContract[]): Groups {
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
