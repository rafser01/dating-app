import pathToRegexp from 'path-to-regexp-es6'
import queryString from 'query-string'
import { Platform } from 'react-native'
import Config from 'react-native-config'

const UUID_REGEXP =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const INT_REGEXP = /^[0-9-\s]+/

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const validateParams = (params: any) => {
  Object.keys(params).forEach((key) => {
    if (key.endsWith('uuid')) {
      if (
        !String(params[key]).match(UUID_REGEXP) &&
        !String(params[key]).match(INT_REGEXP)
      ) {
        // So something
      }
    }
  })
}

class Url {
  route: string

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  reverse: any

  constructor(route: string) {
    this.route = route
    this.reverse = pathToRegexp.compile(route)
  }

  checkPath(pathname: string) {
    const re = pathToRegexp(this.route)
    return re.test(pathname)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  path(props: any = {}) {
    const { queryParams = {}, ...params } = props
    try {
      validateParams(params)
    } catch (err) {
      // Handle error
    }
    const search = queryString.stringify(queryParams)
    try {
      return search ? `${this.reverse(params)}?${search}` : this.reverse(params)
    } catch (err) {
      return '#'
    }
  }
}

function url(route: string) {
  return new Url(route)
}

export const URL_AUTH = url('/users')
export const URL_AUTH_OTPS = url('/otps')
export const URL_AUTH_REFRESH_TOKEN = url('/refresh_token')

export const URL_USERS_VALIDATE_PROFILE = url('/users/validate_profile')
export const URL_USERS_UPDATE_PROFILE = url('/users/update_profile')
export const URL_USERS_ME = url('/users/me')
export const URL_USERS_COUNTERS = url('/users/counters')
export const URL_USERS_PREFERENCES = url('/users/preferences')
export const URL_USERS_UPDATE_PREFERENCES = url('/users/update_preferences')
export const URL_USERS_PROFILE = url('/users/:id/profile')
export const URL_USERS_DELETE = url('/users/delete')
export const URL_USERS_INTERESTED = url('/users/interested')
export const URL_USERS_RECOMMENDATIONS = url('/users/recommendations')
export const URL_USER_UPDATE_PUSH_TOKEN = url('/users/push_tokens')
export const URL_USER_PUSH_NOTIFICATION_NEW_MESSAGE = url(
  '/users/push_notification_new_message'
)

export const URL_USER_IMAGES = url('/user_images')
export const URL_USER_IMAGES_UPDATE = url('/user_images/update')
export const URL_USER_IMAGES_DELETE = url('/user_images/:id/delete')

export const URL_USER_PREMIUM = url('/user_premium')

export const URL_USER_QUOTES = url('/user_quotes')

export const URL_PROMPTS = url('/prompts')

export const URL_CREATE_PAYMENT = url('/create-payment-intent')

export const URL_GRADES = url('/grades')
export const URL_REPORT_OR_UNMATCH_USER = url('/grades/report-or-unmatch')

export const URL_CONVERSATIONS = url('/conversations')

export const URL_SUBSCRIPTION_PACKAGE = url('/subscriptions/products')

export const URL_SUBSCRIPTION_RECEIPT = url('/receipts')

export const URL_MATCHES = url('/matches/:id')

// Add new Public URL here , if you didn't add axios request interceptor will reject the api call without access token

export const PUBLIC_URLS = ['/otps', '/users', '/refresh_token']

export const URL_CLOUDINARY = url(
  `https://api.cloudinary.com/v1_1/${Config.CLOUD_NAME}/image/upload`
)
export const URL_MINIMUM_VERSION = url(
  `/minimum-version?platform=${Platform.OS}`
)
export const URL_REPORT_REASONS = url('/report-reasons')
export const URL_USER_REMAINING_LIKES = url('/users/likes_remaining')
export const URL_FEEDBACK_POST = url('/feedbacks')

export const URL_USER_EVENT = url('/user_events')
export const CHECK_SCREENS_API_END_POINT = url('/users/screens')

export const URL_FEATURE_FLAGS = url('/feature-flags')
