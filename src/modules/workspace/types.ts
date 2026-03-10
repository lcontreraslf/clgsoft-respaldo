import { z } from 'zod'
import {
    projectSchema,
    createProjectSchema,
    updateProjectSchema,
    taskSchema,
    createTaskSchema,
    updateTaskSchema,
} from './contracts/workspace.contract'

export type Project = z.infer<typeof projectSchema>
export type CreateProjectDTO = z.infer<typeof createProjectSchema>
export type UpdateProjectDTO = z.infer<typeof updateProjectSchema>

export type Task = z.infer<typeof taskSchema>
export type CreateTaskDTO = z.infer<typeof createTaskSchema>
export type UpdateTaskDTO = z.infer<typeof updateTaskSchema>
