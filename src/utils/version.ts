import compareVersions from 'compare-versions'
import { Platform } from 'react-native'
import DeviceInfo from 'react-native-device-info'

import app from '../../app.json'

export const getVersion = () => {
  const versionFromExpo = app.expo.version
  const nativeVersion = DeviceInfo.getVersion()
  let version =
    compareVersions(nativeVersion, versionFromExpo) > 0
      ? nativeVersion
      : versionFromExpo
  if (Platform.OS === 'ios') {
    return version
  } else if (Platform.OS === 'android') {
    version += ` (${DeviceInfo.getBuildNumber()})`
  }
  return version
}
