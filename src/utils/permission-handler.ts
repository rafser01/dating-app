import * as Location from 'expo-location'
import { PermissionsAndroid, Platform } from 'react-native'

export class PermissionHandler {
  static requestLocationPermission = async (): Promise<boolean> => {
    if (Platform.OS == 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Allow Gather to access this device's location?",
          message: '',
          buttonNeutral: '',
          buttonNegative: '',
          buttonPositive: '',
        }
      )
      return granted !== 'granted' ? false : true
    }
    const { status } = await Location.requestForegroundPermissionsAsync()
    return status !== 'granted' ? false : true
  }
}
