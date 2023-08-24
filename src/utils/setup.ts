import { Settings, AppEventsLogger } from 'react-native-fbsdk-next'
import { enableScreens } from 'react-native-screens'
import { LogBox, Platform } from 'react-native'
import Config from 'react-native-config'

import { initAxiosInterceptor } from '../fetchers/axios'
import { setNotificationHandler } from '../utils/push-notifications'
import { initSentry } from '../utils/sentry'

export const setup = async () => {
  initAxiosInterceptor()
  initSentry()

  // Initializing FB SDK to track events after user coming from Facebook ad
  try {
    /**
     * iOS
     * Event Manager settings in Facebook app
     * Enable Automatic Advanced Matching -> for ios and android
     * Add bundle id for iOS in facebook apps
     * add bundle id again in event plugin active for ios
     * Add app id, name, cburl in info.plist
     * Android
     * add fb id and client token at strings.xml
     * add package name at event plugin
     * add keyhash
     *  debug  keytool -exportcert -alias androiddebugkey -keystore ~/.android/debug.keystore | openssl sha1 -binary | openssl base64
     *  release keytool -exportcert -alias ACTUAL_ALIAS -keystore ACTUAL_LOCATION | openssl sha1 -binary | openssl base64
     * send test events and check in https://www.facebook.com/events_manager2/list/app/
     *
     * Add custom events and emit event of user status like is user registered, user id(phone number) etc
     * set user id
     * set registration completeness
     *
     */
    Settings.initializeSDK()
    Settings.setAppID(Config.FACEBOOK_APP_ID)
    Settings.setAdvertiserTrackingEnabled(true)
    // Debug
    if (Platform.OS == 'ios') {
      AppEventsLogger.logEvent('TEST_INI_IOS', { TEST: 'GATHER' })
    } else {
      AppEventsLogger.logEvent('TEST_INI_ANDROID', { TEST: 'ANDROID' })
    }
  } catch (error) {
    alert(error)
  }

  enableScreens()

  setNotificationHandler()

  LogBox.ignoreLogs(['Setting a timer', 'Animated'])
}
