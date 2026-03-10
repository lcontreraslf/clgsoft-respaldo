import ProjectListProvider from '@/modules/workspace/ui/projects/project-list/_components/ProjectListProvider'
import ProjectListHeader from '@/modules/workspace/ui/projects/project-list/_components/ProjectListHeader'
import ProjectListContent from '@/modules/workspace/ui/projects/project-list/_components/ProjectListContent'
import getProjects from '@/server/actions/getProjects'
import getScrumboardMembers from '@/server/actions/getScrumboardMembers'

export default async function Page() {
    const projectList = await getProjects()
    const projectMembers = await getScrumboardMembers()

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
