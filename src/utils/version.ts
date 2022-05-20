import { Platform } from 'react-native'
import app from '../../app.json'

export const getVersion = () => {
  let version = app.expo.version

  if (Platform.OS === 'ios') {
    return version
  } else if (Platform.OS === 'android') {
    version += ` (${app.expo.android.versionCode})`
  }
  return version
}
