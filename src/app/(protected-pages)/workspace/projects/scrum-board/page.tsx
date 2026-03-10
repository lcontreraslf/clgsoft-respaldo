import ScrumBoardProvider from '@/modules/workspace/ui/projects/scrum-board/_components/ScrumBoardProvider'
import Board from '@/modules/workspace/ui/projects/scrum-board/_components/Board'
import getScrumboardData from '@/server/actions/getScrumboardData'
import getScrumboardMembers from '@/server/actions/getScrumboardMembers'

export default async function Page() {
    const data = await getScrumboardData()
    const projectMembers = await getScrumboardMembers()

    return (
        <ScrumBoardProvider data={data} projectMembers={projectMembers}>
            <Board />
        </ScrumBoardProvider>
    )
}
