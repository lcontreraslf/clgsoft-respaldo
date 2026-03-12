import ProjectDetails from '@/modules/workspace/ui/projects/project-details/[id]/_components/ProjectDetails'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { requireOrganizationContext } from '@/server/tenancy'
import NotFound from '@/components/shared/NotFound'

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    const ctx = await requireOrganizationContext()
    
    // Real DB calls
    const project = await workspaceService.getProjectById(ctx, params.id)
    const tasks = await workspaceService.getTasks(ctx, params.id)
    
    // Member list (mock for now as per current phase pattern)
    const members = await workspaceService.getMembersMock()

    if (!project) {
        return <NotFound />
    }

    return <ProjectDetails project={project} tasks={tasks} members={members} />
}
