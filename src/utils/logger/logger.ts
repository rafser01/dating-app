import { WARN, LOG, ERROR, INFO } from './logger.types'
import { formatMessage, prepareLog } from './logger.helpers'

const { log, info, warn, error } = console

class Logger {
  // analytics(tag: string, ...messages: any) {
  //   const _log = prepareLog(LOG, tag, messages)
  //   if (process.env.NODE_ENV !== 'production')
  //     log(formatMessage(_log), ...messages)
  // }

  log(tag: string, ...messages: unknown[]) {
    const _log = prepareLog(LOG, tag, messages)
    if (process.env.NODE_ENV !== 'production')
      log(formatMessage(_log), ...messages)
  }

  info(tag: string, ...messages: unknown[]) {
    const log = prepareLog(INFO, tag, messages)
    // if (process.env.NODE_ENV !== 'production') {
    // }
    info(formatMessage(log), ...messages)
  }

  warn(tag: string, ...messages: unknown[]) {
    const log = prepareLog(WARN, tag, messages)
    // if (process.env.NODE_ENV !== 'production') {
    // }
    warn(formatMessage(log), ...messages)
  }

  error(tag: string, ...messages: unknown[]) {
    const log = prepareLog(ERROR, tag, messages)
    // if (process.env.NODE_ENV !== 'production') {
    // }
    error(formatMessage(log), ...messages)
  }
}

export const logger = new Logger()
