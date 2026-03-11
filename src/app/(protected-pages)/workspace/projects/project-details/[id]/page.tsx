import ProjectDetails from '@/modules/workspace/ui/projects/project-details/[id]/_components/ProjectDetails'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import { requireOrganizationContext } from '@/server/tenancy'
import NotFound from '@/components/shared/NotFound'

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params
    const ctx = await requireOrganizationContext()
    
    // Real DB call
    const project = await workspaceService.getProjectById(ctx, params.id)

    if (!project) {
        return <NotFound />
    }

    return <ProjectDetails project={project} />
}
