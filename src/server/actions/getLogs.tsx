/* eslint-disable @typescript-eslint/no-explicit-any */
import { logData } from '@/mock/data/logData'

const getLogs = async (pageIndex: number = 1, pageSize: number = 20, filter?: string[]) => {
    let loadable = true
    const count = (pageIndex - 1) * pageSize
    let logs = logData
    if (count >= logs.length) {
        loadable = false
    }
    logs = logs.slice(count, pageIndex * pageSize)

    if (filter) {
        logs = structuredClone(logs).map((log) => {
            log.events = log.events.filter((event: any) =>
                filter.includes(event.type),
            ) as any
            return log
        }) as any
    }

    const response = {
        data: logs,
        loadable,
    }

    return response
}

export default getLogs
