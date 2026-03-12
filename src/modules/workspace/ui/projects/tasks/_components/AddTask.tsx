'use client'

import { useEffect, useState, useRef } from 'react'
import classNames from '@/utils/classNames'
import Tag from '@/components/ui/Tag'
import Avatar from '@/components/ui/Avatar'
import Table from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import Dropdown from '@/components/ui/Dropdown'
import Badge from '@/components/ui/Badge'
import DatePicker from '@/components/ui/DatePicker'
import { labelClass } from '../utils'
import { useTasksStore } from '../_store/tasksStore'
import { createTask } from '@/server/actions/workspace/createTask'
import {
    mapTaskStatusToDB,
    mapTaskPriorityToDB,
} from '@/modules/workspace/ui/helpers/taskStatus'
import {
    TbPlus,
    TbCircleCheck,
    TbChevronDown,
    TbCalendar,
    TbUser,
} from 'react-icons/tb'
import dayjs from 'dayjs'
import uniqueId from 'lodash/uniqueId'
import type { Task } from '../types'
import type { TaskStatusUI, TaskPriorityUI } from '@/modules/workspace/ui/helpers/taskStatus'

type AddTaskProps = {
    groupKey: string
    projectId: string
    isCreatingTask: boolean
    onAddTaskClick: (key: string) => void
    onCreateTask: (task: Task) => void
}

const { TBody, Tr, Td } = Table

const priorityList: TaskPriorityUI[] = ['Low', 'Medium', 'High']
const statusList: TaskStatusUI[] = ['Pending', 'In progress', 'Completed']

const AddTask = ({
    groupKey,
    projectId,
    isCreatingTask,
    onAddTaskClick,
    onCreateTask,
}: AddTaskProps) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const descriptionRef = useRef<HTMLTextAreaElement>(null)

    const [focused, setFocused] = useState(false)
    const [status, setStatus] = useState<TaskStatusUI | ''>('')
    const [priority, setPriority] = useState<TaskPriorityUI | ''>('')
    const [assignee, setAssignee] = useState('')
    const [dueDate, setDuedate] = useState<number | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const { boardMembers } = useTasksStore()

    useEffect(() => {
        if (isCreatingTask) {
            inputRef.current?.focus()
        }
    }, [isCreatingTask])

    const handleCreateClick = async () => {
        const title = inputRef.current?.value?.trim()
        if (!title) {
            inputRef.current?.focus()
            return
        }

        const resolvedStatus = (status || 'Pending') as TaskStatusUI
        const resolvedPriority = (priority || 'Low') as TaskPriorityUI

        setLoading(true)
        setError(null)

        const result = await createTask({
            projectId: projectId || undefined,
            title,
            description: descriptionRef.current?.value?.trim() || undefined,
            status: mapTaskStatusToDB(resolvedStatus),
            priority: mapTaskPriorityToDB(resolvedPriority),
            dueDate: dueDate ? dayjs.unix(dueDate).toISOString() : undefined,
        })

        setLoading(false)

        if (!result.success) {
            setError(result.error)
            return
        }

        // Optimistic update: create a UI-compatible task object
        const uiTask: Task = {
            id: result.task.id,
            name: result.task.title,
            progress: resolvedStatus,
            assignee: {
                id: assignee,
                name: boardMembers.find((m) => m.id === assignee)?.name || '',
                img: boardMembers.find((m) => m.id === assignee)?.img || '',
            },
            priority: resolvedPriority,
            dueDate,
            checked: false,
        }

        onCreateTask(uiTask)
        setStatus('')
        setPriority('')
        setAssignee('')
        setDuedate(null)
    }

    return (
        <>
            {isCreatingTask ? (
                <>
                    <div
                        className={classNames(
                            'rounded-lg transition-shadow duration-150',
                            focused && 'shadow-xl',
                        )}
                    >
                        <Table hoverable={false} overflow={false}>
                            <TBody>
                                <Tr>
                                    <Td className="w-[66px]"></Td>
                                    <Td className="w-[40px] text-2xl">
                                        <TbCircleCheck />
                                    </Td>
                                    <Td className="w-[500px]">
                                        <div className="flex flex-col gap-1">
                                            <input
                                                ref={inputRef}
                                                className="outline-0 font-semibold w-full heading-text bg-transparent"
                                                placeholder="Enter task name"
                                                onFocus={() => setFocused(true)}
                                                onBlur={() => setFocused(false)}
                                            />
                                            <textarea
                                                ref={descriptionRef}
                                                className="outline-0 text-sm w-full bg-transparent resize-none text-gray-500 placeholder-gray-400"
                                                placeholder="Description (optional)"
                                                rows={1}
                                            />
                                        </div>
                                    </Td>
                                    <Td className="w-[150px]">
                                        <Dropdown
                                            renderTitle={
                                                <div className="flex items-center gap-1 cursor-pointer">
                                                    {status ? (
                                                        <Tag
                                                            className={`${
                                                                status
                                                                    ? labelClass[status]
                                                                    : ''
                                                            }`}
                                                        >
                                                            {status}
                                                        </Tag>
                                                    ) : (
                                                        <span className="font-semibold">
                                                            Status
                                                        </span>
                                                    )}
                                                    <TbChevronDown className="text-lg" />
                                                </div>
                                            }
                                            placement="bottom-end"
                                        >
                                            {statusList.map((s) => (
                                                <Dropdown.Item
                                                    key={s}
                                                    eventKey={s}
                                                    onSelect={() => setStatus(s)}
                                                >
                                                    <div className="flex items-center">
                                                        <Badge
                                                            innerClass={`${labelClass[s]}`}
                                                        />
                                                        <span className="ml-2 rtl:mr-2">
                                                            {s}
                                                        </span>
                                                    </div>
                                                </Dropdown.Item>
                                            ))}
                                        </Dropdown>
                                    </Td>
                                    <Td className="w-[150px]">
                                        <Dropdown
                                            renderTitle={
                                                <div className="flex items-center gap-1 cursor-pointer">
                                                    {priority ? (
                                                        <Tag
                                                            className={`${
                                                                priority
                                                                    ? labelClass[priority]
                                                                    : ''
                                                            }`}
                                                        >
                                                            {priority}
                                                        </Tag>
                                                    ) : (
                                                        <span className="font-semibold">
                                                            Priority
                                                        </span>
                                                    )}
                                                    <TbChevronDown className="text-lg" />
                                                </div>
                                            }
                                            placement="bottom-end"
                                        >
                                            {priorityList.map((p) => (
                                                <Dropdown.Item
                                                    key={p}
                                                    eventKey={p}
                                                    onSelect={() => setPriority(p)}
                                                >
                                                    <div className="flex items-center">
                                                        <Badge
                                                            innerClass={`${labelClass[p]}`}
                                                        />
                                                        <span className="ml-2 rtl:mr-2">
                                                            {p}
                                                        </span>
                                                    </div>
                                                </Dropdown.Item>
                                            ))}
                                        </Dropdown>
                                    </Td>
                                    <Td className="w-[150px]">
                                        <div className="flex items-center gap-2 cursor-pointer relative max-w-[200px]">
                                            <TbCalendar className="text-xl" />
                                            <span className="font-semibold">
                                                {dueDate
                                                    ? dayjs
                                                          .unix(dueDate)
                                                          .format('DD MMM')
                                                    : 'Due date'}
                                            </span>
                                            <DatePicker
                                                className="opacity-0 cursor-pointer absolute"
                                                value={dayjs
                                                    .unix(
                                                        dueDate ||
                                                            dayjs().unix(),
                                                    )
                                                    .toDate()}
                                                inputtable={false}
                                                inputPrefix={null}
                                                inputSuffix={null}
                                                clearable={false}
                                                onChange={(date) =>
                                                    setDuedate(
                                                        dayjs(
                                                            date as Date,
                                                        ).unix(),
                                                    )
                                                }
                                            />
                                        </div>
                                    </Td>
                                    <Td className="py-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <Dropdown
                                                placement="bottom"
                                                renderTitle={
                                                    <div className="flex items-center gap-2 cursor-pointer">
                                                        {assignee ? (
                                                            <>
                                                                <Avatar
                                                                    shape="circle"
                                                                    size="sm"
                                                                    src={
                                                                        boardMembers.find(
                                                                            (m) =>
                                                                                m.id ===
                                                                                assignee,
                                                                        )?.img
                                                                    }
                                                                />
                                                                <span className="font-bold heading-text">
                                                                    {
                                                                        boardMembers.find(
                                                                            (m) =>
                                                                                m.id ===
                                                                                assignee,
                                                                        )?.name
                                                                    }
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <TbUser className="text-xl" />
                                                                <span className="font-semibold">
                                                                    Assignee
                                                                </span>
                                                            </>
                                                        )}
                                                    </div>
                                                }
                                            >
                                                {boardMembers.map((member) => (
                                                    <Dropdown.Item
                                                        key={member.name}
                                                        eventKey={member.id}
                                                        onSelect={() =>
                                                            setAssignee(
                                                                member.id,
                                                            )
                                                        }
                                                    >
                                                        <div className="flex items-center">
                                                            <Avatar
                                                                shape="circle"
                                                                size={22}
                                                                src={member.img}
                                                            />
                                                            <span className="ml-2 rtl:mr-2">
                                                                {member.name}
                                                            </span>
                                                        </div>
                                                    </Dropdown.Item>
                                                ))}
                                            </Dropdown>

                                            <div className="flex flex-col items-end gap-1">
                                                {error && (
                                                    <span className="text-red-500 text-xs">
                                                        {error}
                                                    </span>
                                                )}
                                                <Button
                                                    size="sm"
                                                    variant="solid"
                                                    loading={loading}
                                                    onClick={handleCreateClick}
                                                >
                                                    Create
                                                </Button>
                                            </div>
                                        </div>
                                    </Td>
                                </Tr>
                            </TBody>
                        </Table>
                    </div>
                </>
            ) : (
                <Button
                    block
                    icon={<TbPlus />}
                    customColorClass={() =>
                        'border-dashed border-2 hover:ring-transparent bg-gray-50'
                    }
                    onClick={() => onAddTaskClick(groupKey)}
                >
                    Add task
                </Button>
            )}
        </>
    )
}

export default AddTask
