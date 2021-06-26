export type LOG_TYPE = 'LOG' | 'WARN' | 'ERROR' | 'INFO'
export const LOGS_STORAGE_KEY = 'LOGS'
export const LOG = 'LOG'
export const WARN = 'WARN'
export const ERROR = 'ERROR'
export const INFO = 'INFO'

export type Log = {
  createdAt: Date
  type: LOG_TYPE
  tag: string
  message: string
  extraData?: unknown
}
export type LoggerFunction = (
  message: unknown,
  analyticAction?: string,
  extraData?: unknown
) => void

export type Logger = {
  log: LoggerFunction
  warn: LoggerFunction
  error: LoggerFunction
  info: LoggerFunction
}
