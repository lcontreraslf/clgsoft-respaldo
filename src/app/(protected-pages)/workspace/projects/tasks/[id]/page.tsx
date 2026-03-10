import IssueProvider from '@/modules/workspace/ui/projects/tasks/[id]/_components/IssueProvider'
import Issue from '@/modules/workspace/ui/projects/tasks/[id]/_components/Issue'
import NotFound from '@/components/shared/NotFound'
import getTask from '@/server/actions/getTask'
import getScrumboardMembers from '@/server/actions/getScrumboardMembers'
import isEmpty from 'lodash/isEmpty'

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params

    const data = await getTask(params)
    const memberList = await getScrumboardMembers()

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
