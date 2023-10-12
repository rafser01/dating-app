import { getVersion } from './index'
import * as Sentry from '@sentry/react-native'
import Config from 'react-native-config'

export const initSentry = () =>
  Sentry.init({
    dsn: Config.SENTRY_DSN,
    debug: __DEV__, // Sentry will try to print out useful debugging information if something goes wrong with sending an event. Set this to `false` in production.
    environment: Config.TARGET_NAME,
    release: `gather-app@${getVersion()}`,
  })

export const captureException = (
  error: ReturnType<typeof Error>,
  type: string,
  extraValue: unknown
) => {
  Sentry.withScope((scope: Sentry.Scope) => {
    scope.setExtra(type, extraValue)
    Sentry.captureException(
      typeof error == 'string'
        ? error
        : typeof error == 'object'
        ? JSON.stringify(error)
        : ''
    )
  })
}
