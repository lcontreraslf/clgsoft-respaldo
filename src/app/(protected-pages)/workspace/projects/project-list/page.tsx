import ProjectListProvider from '@/modules/workspace/ui/projects/project-list/_components/ProjectListProvider'
import ProjectListHeader from '@/modules/workspace/ui/projects/project-list/_components/ProjectListHeader'
import ProjectListContent from '@/modules/workspace/ui/projects/project-list/_components/ProjectListContent'
import { workspaceService } from '@/modules/workspace/services/workspace.service'

export default async function Page() {
    const projectList = await workspaceService.getProjectsMock()
    const projectMembers = await workspaceService.getMembersMock()

    return (
        <ProjectListProvider
            projectList={projectList}
            projectMembers={projectMembers}
        >
            <div>
                <ProjectListHeader />
                <ProjectListContent />
            </div>
        </ProjectListProvider>
    )
}
