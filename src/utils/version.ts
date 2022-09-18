import { Platform } from 'react-native'
import DeviceInfo from 'react-native-device-info'

export const getVersion = () => {
  const nativeVersion = DeviceInfo.getVersion()
  let version = nativeVersion
  if (Platform.OS === 'ios') {
    return version
  } else if (Platform.OS === 'android') {
    version += ` (${DeviceInfo.getBuildNumber()})`
  }
  return version
}
