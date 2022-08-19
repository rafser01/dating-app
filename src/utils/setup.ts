import { initAxiosInterceptor } from '../fetchers/axios'
import { initSentry, setNotificationHandler } from '../utils'
import { Settings } from 'react-native-fbsdk-next'
import { enableScreens } from 'react-native-screens'
import { LogBox } from 'react-native'
import { requestUserPermissionForFCMNotification } from './register-fcm-token'

export const setup = async () => {
  await requestUserPermissionForFCMNotification()
  initAxiosInterceptor()
  initSentry()

  // Initializing FB SDK to track events after user coming from Facebook ad
  Settings.initializeSDK()

  enableScreens()

  setNotificationHandler()

  LogBox.ignoreLogs(['Setting a timer', 'Animated'])
}
