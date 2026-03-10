import ScrumBoardProvider from './_components/ScrumBoardProvider'
import Board from './_components/Board'
import { workspaceService } from '@/modules/workspace/services/workspace.service'

export default async function Page() {
    const data = await workspaceService.getScrumboardDataMock()
    const projectMembers = await workspaceService.getMembersMock()

    return (
        <ScrumBoardProvider data={data} projectMembers={projectMembers}>
            <Board />
        </ScrumBoardProvider>
    )
}
