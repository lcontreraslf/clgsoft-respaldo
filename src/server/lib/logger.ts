import pino from 'pino'

const isProduction = process.env.NODE_ENV === 'production'

/**
 * Pino Logger Centralizado
 * Usa formato visual (pino-pretty) en desarrollo y JSON puro en producción para ingesta 
 * por sistemas como Datadog, ELK, CloudWatch, etc.
 */
export const logger = pino({
    level: process.env.LOG_LEVEL || 'info',
    transport: isProduction
        ? undefined
        : {
            target: 'pino-pretty',
            options: {
                colorize: true,
                ignore: 'pid,hostname',
                translateTime: 'SYS:standard',
            },
        },
    redact: {
        paths: [
            'password', 
            'token', 
            'authorization', 
            'secret', 
            'sessionToken', 
            'email',
            'phone',
            '*.password', 
            '*.token',
            '*.email'
        ],
        censor: '[REDACTED]',
    },
})

// Tipos de log: logger.info('msg'), logger.error(err, 'msg'), logger.warn('msg'), logger.debug('msg')
