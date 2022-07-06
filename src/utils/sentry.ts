import { env } from '../config/env'
import { getVersion } from './index'
import * as Sentry from '@sentry/react-native'

export const initSentry = () =>
  Sentry.init({
    dsn: env.SENTRY_DSN,
    debug: __DEV__, // Sentry will try to print out useful debugging information if something goes wrong with sending an event. Set this to `false` in production.
    environment: env.TARGET_NAME,
    release: `gather-app@${getVersion()}`,
  })
