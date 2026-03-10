import ScrumBoardProvider from './_components/ScrumBoardProvider'
import Board from './_components/Board'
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
