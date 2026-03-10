import ScrumBoardProvider from '@/modules/workspace/ui/projects/scrum-board/_components/ScrumBoardProvider'
import Board from '@/modules/workspace/ui/projects/scrum-board/_components/Board'
import getScrumboardData from '@/server/actions/getScrumboardData'
import getSrcumboardMembers from '@/server/actions/getSrcumboardMembers'

export default async function Page() {
    const data = await getScrumboardData()
    const projectMembers = await getSrcumboardMembers()

    return (
        <ScrumBoardProvider data={data} projectMembers={projectMembers}>
            <Board />
        </ScrumBoardProvider>
    )
}
