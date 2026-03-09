'use client'
import Avatar from '@/components/ui/Avatar'
import Dropdown from '@/components/ui/Dropdown'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import Link from 'next/link'
import signOut from '@/server/actions/auth/handleSignOut'
import useCurrentSession from '@/utils/hooks/useCurrentSession'
import type { JSX } from 'react'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { getUserOrganizations } from '@/server/actions/organization/getUserOrganizations'
import {
    PiUserDuotone,
    PiGearDuotone,
    PiPulseDuotone,
    PiSignOutDuotone,
    PiBuildingsDuotone,
    PiCheckCircleDuotone
} from 'react-icons/pi'

type DropdownList = {
    label: string
    path: string
    icon: JSX.Element
}

const dropdownItemList: DropdownList[] = [
    {
        label: 'Profile',
        path: '/concepts/account/settings',
        icon: <PiUserDuotone />,
    },
    {
        label: 'Account Setting',
        path: '/concepts/account/settings',
        icon: <PiGearDuotone />,
    },
    {
        label: 'Activity Log',
        path: '/concepts/account/activity-log',
        icon: <PiPulseDuotone />,
    },
]

const _UserDropdown = () => {
    const { session } = useCurrentSession()
    const { update } = useSession()
    const [orgs, setOrgs] = useState<any[]>([])

    useEffect(() => {
        getUserOrganizations().then(setOrgs)
    }, [])

    const handleSignOut = async () => {
        await signOut()
    }

    const avatarProps = {
        ...(session?.user?.image
            ? { src: session?.user?.image }
            : { icon: <PiUserDuotone /> }),
    }

    return (
        <Dropdown
            className="flex"
            toggleClassName="flex items-center"
            renderTitle={
                <div className="cursor-pointer flex items-center">
                    <Avatar size={32} {...avatarProps} />
                </div>
            }
            placement="bottom-end"
        >
            <Dropdown.Item variant="header">
                <div className="py-2 px-3 flex items-center gap-3">
                    <Avatar {...avatarProps} />
                    <div>
                        <div className="font-bold text-gray-900 dark:text-gray-100">
                            {session?.user?.name || 'Anonymous'}
                        </div>
                        <div className="text-xs">
                            {session?.user?.email || 'No email available'}
                        </div>
                    </div>
                </div>
            </Dropdown.Item>
            <Dropdown.Item variant="divider" />
            {dropdownItemList.map((item) => (
                <Dropdown.Item
                    key={item.label}
                    eventKey={item.label}
                    className="px-0"
                >
                    <Link className="flex h-full w-full px-2" href={item.path}>
                        <span className="flex gap-2 items-center w-full">
                            <span className="text-xl">{item.icon}</span>
                            <span>{item.label}</span>
                        </span>
                    </Link>
                </Dropdown.Item>
            ))}
            <Dropdown.Item variant="divider" />
            
            {orgs.length > 0 && (
                <>
                    <div className="px-3 py-1 mt-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Organizations
                    </div>
                    {orgs.map((org) => (
                        <Dropdown.Item
                            key={org.id}
                            eventKey={org.id}
                            className="px-3 py-2 cursor-pointer"
                            onClick={async () => {
                                await update({ activeTenantId: org.id })
                                window.location.reload()
                            }}
                        >
                            <span className="flex items-center gap-2 w-full">
                                <span className="text-xl">
                                    <PiBuildingsDuotone />
                                </span>
                                <span className="flex-1 text-sm font-medium text-gray-700 dark:text-gray-200">
                                    {org.name}
                                </span>
                                {session?.user?.activeTenantId === org.id && (
                                    <span className="text-xl text-indigo-500">
                                        <PiCheckCircleDuotone />
                                    </span>
                                )}
                            </span>
                        </Dropdown.Item>
                    ))}
                    <Dropdown.Item variant="divider" />
                </>
            )}

            <Dropdown.Item
                eventKey="Sign Out"
                className="gap-2"
                onClick={handleSignOut}
            >
                <span className="text-xl">
                    <PiSignOutDuotone />
                </span>
                <span>Sign Out</span>
            </Dropdown.Item>
        </Dropdown>
    )
}

const UserDropdown = withHeaderItem(_UserDropdown)

export default UserDropdown
