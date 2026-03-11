import ProjectListProvider from '@/modules/workspace/ui/projects/project-list/_components/ProjectListProvider'
import ProjectListHeader from '@/modules/workspace/ui/projects/project-list/_components/ProjectListHeader'
import ProjectListContent from '@/modules/workspace/ui/projects/project-list/_components/ProjectListContent'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { requireOrganizationContext } from '@/server/tenancy'
import type { ProjectList, ProjectMembers } from '@/modules/workspace/ui/projects/project-list/types'

export default async function Page() {
    const ctx = await requireOrganizationContext()
    
    // Real DB call
    const dbProjects = await workspaceService.getProjects(ctx)
    
    // Mock call (permitted for members in this phase)
    const projectMembers = await workspaceService.getMembersMock()

    // Mapper inline mínimo para satisfacer la interfaz de ProjectListProvider
    const projectList: ProjectList = dbProjects.map((p) => ({
        id: p.id,
        name: p.name,
        desc: p.description ?? '',
        totalTask: 0,
        completedTask: 0,
        progression: 0,
        member: [], // Se mantiene vacío ya que getMembersMock retorna la lista global de miembros, no por proyecto
    }))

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
