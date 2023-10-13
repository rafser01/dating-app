import { getVersion } from './index'
import * as Sentry from '@sentry/react-native'
import Config from 'react-native-config'
import { AuthParamList } from '../navigation/Auth.navigator'

export const initSentry = () =>
  Sentry.init({
    dsn: Config.SENTRY_DSN,
    debug: __DEV__, // Sentry will try to print out useful debugging information if something goes wrong with sending an event. Set this to `false` in production.
    environment: Config.TARGET_NAME,
    release: `gather-app@${getVersion()}`,
    // beforeBreadcrumb(breadcrumb, hint) { TODO: uncomment if you want to ignore/avoid automatic event of any ui click
    //   return breadcrumb?.category === "ui.click" ? null : breadcrumb;
    // }
  })
type type_of_event =
  | 'click'
  | 'input'
  | 'error'
  | 'api_response_success'
  | 'upload'
  | 'remove'
export const onEvent = (
  screen_name: keyof AuthParamList,
  type: type_of_event,
  name_of_event: string
) => `${screen_name} -> on ${type} -> ${name_of_event}`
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

export const addAuthBreadCrumbs = (
  screen_name: keyof AuthParamList,
  type: type_of_event,
  name_of_event: string,
  data?: object
) => {
  if (data) {
    Sentry.addBreadcrumb({
      level: Sentry.Severity.Info,
      category: 'auth',
      message: onEvent(screen_name, type, name_of_event),
      data: data,
    })
  } else {
    Sentry.addBreadcrumb({
      level: Sentry.Severity.Info,
      category: 'auth',
      message: onEvent(screen_name, type, name_of_event),
    })
  }
}

type type = 'foreground' | 'background'
export const addAppStateBreadCrumbs = (type: type, length?: number) => {
  Sentry.addBreadcrumb({
    level: Sentry.Severity.Info,
    category: 'appState',
    message:
      type == 'background' ? `${type}: Duration ${length}` : 'Foreground',
  })
}
