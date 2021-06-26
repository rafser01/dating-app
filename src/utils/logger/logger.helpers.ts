import { Log, LOG_TYPE } from './logger.types'

export const formatMessage = (log: Log) => `${log.createdAt} - ${log.tag}: `

export const prepareLog = (
  type: LOG_TYPE,
  tag: string,
  message: unknown,
  extraData?: unknown
): Log => {
  return {
    createdAt: new Date(),
    type,
    message: JSON.stringify(message),
    tag,
    extraData,
  }
}
