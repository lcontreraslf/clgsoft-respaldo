/**
 * Simple structured logger abstraction.
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug'

interface LogEntry {
    level: LogLevel
    message: string
    timestamp: string
    context?: Record<string, unknown>
}

class Logger {
    private format(level: LogLevel, message: string, context?: Record<string, unknown>): LogEntry {
        return {
            level,
            message,
            timestamp: new Date().toISOString(),
            context
        }
    }

    info(message: string, context?: Record<string, unknown>) {
        console.log(JSON.stringify(this.format('info', message, context)))
    }

    warn(message: string, context?: Record<string, unknown>) {
        console.warn(JSON.stringify(this.format('warn', message, context)))
    }

    error(message: string, error: Error | string, context?: Record<string, unknown>) {
        const errorMessage = typeof error === 'string' ? error : error.message
        console.error(JSON.stringify(this.format('error', message, { ...context, error: errorMessage })))
    }

    debug(message: string, context?: Record<string, unknown>) {
        console.debug(JSON.stringify(this.format('debug', message, context)))
    }
}

export const logger = new Logger()
