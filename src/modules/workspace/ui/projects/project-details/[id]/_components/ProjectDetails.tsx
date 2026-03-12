'use client'

import { useState, lazy, Suspense } from 'react'
import Spinner from '@/components/ui/Spinner'
import ProjectDetailsHeader from './ProjectDetailsHeader'
import ProjectDetailsNavigation from './ProjectDetailsNavigation'
import useResponsive from '@/utils/hooks/useResponsive'
import type { GetProjectDetailsResponse } from '../types'
import type { 
    Project as ProjectContract, 
    Task as TaskContract 
} from '@/modules/workspace/contracts/workspace.contract'

const defaultNavValue = 'overview'
const settingsNavValue = 'settings'

const ProjectDetailsOverview = lazy(() => import('./ProjectDetailsOverview'))
const ProjectDetailsTask = lazy(() => import('./ProjectDetailsTask'))
const ProjectDetailsAttachments = lazy(
    () => import('./ProjectDetailsAttachments'),
)
const ProjectDetailsActivity = lazy(() => import('./ProjectDetailsActivity'))
const ProjectDetailsSetting = lazy(() => import('./ProjectDetailsSetting'))

type ProjectDetailsProps = {
    project: ProjectContract
    tasks: TaskContract[]
    members: { participantMembers: any[]; allMembers: any[] }
}

const ProjectDetails = ({ project, tasks, members }: ProjectDetailsProps) => {
    // Mapper para mantener compatibilidad con la estructura visual actual
    const data: GetProjectDetailsResponse = {
        name: project.name,
        content: project.description ?? '',
        client: {
            clientName: 'Default Client',
            skateHolder: { name: 'N/A', img: '' },
            projectManager: { name: 'N/A', img: '' },
        },
        schedule: {
            startDate: project.createdAt.getTime(),
            dueDate: project.createdAt.getTime(),
            status: project.status,
            completion: 0,
        },
    }

    // Mock mutate para no romper las funciones de edición por ahora (no persisten en esta fase)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const mutate = (_newData: GetProjectDetailsResponse, _revalidate?: boolean) => {}

    const { larger } = useResponsive()

    const [selectedNav, setSelectedNav] = useState(defaultNavValue)
    const [isContentEdit, setIsContentEdit] = useState(false)

    const handleEdit = (isEdit: boolean) => {
        setSelectedNav(settingsNavValue)
        setIsContentEdit(isEdit)
    }

    const handleContentChange = (content: string) => {
        mutate({ ...(data as GetProjectDetailsResponse), content }, false)
        setIsContentEdit(false)
    }

    const handleUpdate = ({
        name,
        content,
        dueDate,
    }: {
        name: string
        content: string
        dueDate: number
    }) => {
        const newData = { ...data }
        newData.name = name
        newData.content = content
        if (newData.schedule) {
            newData.schedule.dueDate = dueDate
        }

        mutate({ ...(newData as GetProjectDetailsResponse) }, false)
        setIsContentEdit(false)
        setSelectedNav(defaultNavValue)
    }

    const handleNavigationChange = (val: string) => {
        if (val === settingsNavValue) {
            setIsContentEdit(true)
        } else {
            setIsContentEdit(false)
        }
        setSelectedNav(val)
    }

    return (
        <div>
            {data && (
                <>
                    <ProjectDetailsHeader
                        title={data.name}
                        isContentEdit={isContentEdit}
                        selected={selectedNav}
                        onEdit={handleEdit}
                        onChange={handleNavigationChange}
                    />
                    <div className="mt-6 flex gap-12">
                        {larger.xl && (
                            <ProjectDetailsNavigation
                                selected={selectedNav}
                                onChange={handleNavigationChange}
                            />
                        )}
                        <div className="w-full">
                            <Suspense
                                fallback={
                                    <div className="my-4 mx-auto text-center flex justify-center">
                                        <Spinner size={40} />
                                    </div>
                                }
                            >
                                {selectedNav === defaultNavValue && (
                                    <ProjectDetailsOverview
                                        content={data.content}
                                        client={data.client}
                                        schedule={data.schedule}
                                        isContentEdit={isContentEdit}
                                        setIsContentEdit={setIsContentEdit}
                                        onContentChange={handleContentChange}
                                    />
                                )}
                                {selectedNav === 'tasks' && (
                                    <ProjectDetailsTask 
                                        projectId={project.id} 
                                        tasks={tasks}
                                        members={members}
                                    />
                                )}
                                {selectedNav === 'attachments' && (
                                    <ProjectDetailsAttachments />
                                )}
                                {selectedNav === 'activity' && (
                                    <ProjectDetailsActivity />
                                )}
                                {selectedNav === 'settings' && (
                                    <ProjectDetailsSetting
                                        name={data.name}
                                        content={data.content}
                                        dueDate={data.schedule.dueDate}
                                        onUpdate={handleUpdate}
                                    />
                                )}
                            </Suspense>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default ProjectDetails
