import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging'
import { Platform } from 'react-native'
import notifee, { AndroidImportance } from '@notifee/react-native'
import { isEmulator } from 'react-native-device-info'

// import { sendbird } from '../../AppWrapper'
import { captureException } from './sentry'
import {
  NOTIFICATION_CHANNEL_ID_ANDROID,
  NOTIFICATION_CHANNEL_NAME,
} from '../constants'

export const registerFCMToken = async (): Promise<string | undefined> => {
  const isVirtualDevice = await isEmulator()
  if (!isVirtualDevice) {
    let token
    let apns
    try {
      if (Platform.OS == 'ios') {
        apns = await messaging().getAPNSToken()
        token = await messaging().getToken()
        if (!apns) {
          captureException(new Error('APNS token not available'), '', '')
          return
        }
        // TODO: will be enabled once back to sendbird
        // await sendbird.registerAPNSPushTokenForCurrentUser(apns)
      } else {
        token = await messaging().getToken()
        if (!token) {
          captureException(new Error('FCM token not available'), '', '')
          return
        }
        // TODO: will be enabled once back to sendbird
        // await sendbird.registerGCMPushTokenForCurrentUser(token)
      }
      return token
    } catch (error) {
      captureException(error as Error, '', '')
    }
  }
}

export const showMessage = async (
  message: FirebaseMessagingTypes.RemoteMessage
) => {
  try {
    if (message?.notification) {
      notifee.displayNotification({
        id: message.messageId,
        title: message.notification.title,
        body: message.notification.body,
      })
      return
    }
    if (message?.data?.sendbird) {
      const payload = JSON.parse(message?.data?.sendbird)
      const text = message.data?.message
      const channelId = await notifee.createChannel({
        id: NOTIFICATION_CHANNEL_ID_ANDROID,
        name: NOTIFICATION_CHANNEL_NAME,
      })
      await notifee.displayNotification({
        id: message?.messageId,
        title: 'New message has arrived!',
        subtitle: `Number of unread messages: ${payload.unread_message_count}`,
        body: text,
        data: payload,
        android: {
          channelId,
          importance: AndroidImportance.HIGH,
          pressAction: {
            id: 'default',
          },
        },
        ios: {
          foregroundPresentationOptions: {
            alert: true,
            badge: true,
            sound: true,
          },
        },
      })
    }
  } catch (error) {
    captureException(error as Error, '', '')
  }
}

export const requestUserPermissionForFCMNotification = async () => {
  const authStatus = await messaging().requestPermission()
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL

  if (!enabled) {
    return false
  }
  return true
}
