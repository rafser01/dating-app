import Config from 'react-native-config'
import { SCREEN_WIDTH } from './layout'

export const SIGN_UP_SCREENS = {
  SIGN_UP_WELCOME_SCREEN: 'SIGN_UP_WELCOME_SCREEN',
  SIGN_UP_EMAIL_SCREEN: 'SIGN_UP_EMAIL_SCREEN',
  SIGN_UP_NEW_WELCOME_SCREEN: 'SIGN_UP_NEW_WELCOME_SCREEN',
  SIGN_UP_PHONE_NUMBER_SCREEN: 'SIGN_UP_PHONE_NUMBER_SCREEN',
}
const APPLE_STORE_ID = 'id1489387099'

export const DEFAULT_AGE = 18
export const MAX_DISTANCE = 1000
export const SPLASH_TIMEOUT = 3000
export const ONE_HOUR_IN_MS = 1000 * 60 * 60
export const BACKGROUND_NOTIFICATION_TASK = 'BACKGROUND-NOTIFICATION-TASK'

export const APP_STORE_LINK =
  'itms-apps://apps.apple.com/id/app/gather-catholic-relationships/id1489387099?l=id'

export const NOTIFICATION_CHANNEL_ID_ANDROID = 'SENDBIRD_NOTIFICATION_CHANNEL'
export const NOTIFICATION_CHANNEL_NAME = 'Gather'
export const IOS_MANAGE_SUBSCRIPTION_LINK =
  'https://apps.apple.com/account/subscriptions'
export const ANDROID_MANAGE_SUBSCRIPTION_LINK = `https://play.google.com/store/account/subscriptions?package=${Config.BUNDLE_ID}&sku`
export const MESSAGE_QUERY_LIMIT = 30
export const PRODUCTION_PACKAGE_OR_BUNDLE_ID = 'com.bauhauslabs.koin'
export const PLAY_STORE_LINK = `market://details?id=${PRODUCTION_PACKAGE_OR_BUNDLE_ID}`
export const IOS_FEEDBACK_LINK = `https://itunes.apple.com/us/app/appName/${APPLE_STORE_ID}?mt=8&action=write-review`
export const ANDROID_FEEDBACK_LINK = `https://play.google.com/store/apps/details?id=com.bauhauslabs.koin`

export const MAX_RESPONSE_TIME = 12000
export const ELEMENT_INITIAL_HEIGHT = 110
export const WIDTH_HEIGHT_ELEMENT =  Math.round(SCREEN_WIDTH * 0.8)
