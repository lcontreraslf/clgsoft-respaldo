import ProjectListProvider from './_components/ProjectListProvider'
import ProjectListHeader from './_components/ProjectListHeader'
import ProjectListContent from './_components/ProjectListContent'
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
