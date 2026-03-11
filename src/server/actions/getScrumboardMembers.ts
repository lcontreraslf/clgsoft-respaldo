import { usersData } from '@/mock/data/usersData'

const getScrumboardMembers = async (organizationId?: string) => {
    // organizationId is accepted to follow the contract even if mock data is used
    if (organizationId === '') {
        // Optional validation if strictness is needed even in action
    }
    const borderMembersId = ['3', '2', '4', '7', '1', '10', '9']
    const participantMembers = usersData.filter((user) =>
        borderMembersId.includes(user.id),
    )
    return {
        participantMembers,
        allMembers: usersData,
    }
}

export default getScrumboardMembers
