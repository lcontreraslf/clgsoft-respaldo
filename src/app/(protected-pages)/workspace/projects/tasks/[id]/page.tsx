import IssueProvider from '@/modules/workspace/ui/projects/tasks/[id]/_components/IssueProvider'
import Issue from '@/modules/workspace/ui/projects/tasks/[id]/_components/Issue'
import NotFound from '@/components/shared/NotFound'
import { workspaceService } from '@/modules/workspace/services/workspace.service'
import isEmpty from 'lodash/isEmpty'

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params

    const data = await workspaceService.getTaskMock(params)
    const memberList = await workspaceService.getMembersMock()

    if (isEmpty(data)) {
        return (
            <div className="h-full flex flex-col items-center justify-center">
                <NotFound message="No issue found!" />
            </div>
        )
    }

    return (
        <IssueProvider issueData={data} memberList={memberList}>
            <Issue />
        </IssueProvider>
    )
}
