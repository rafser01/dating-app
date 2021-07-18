import * as Location from 'expo-location'
import * as ImagePicker from 'expo-image-picker'
import { Platform } from 'react-native'


export class PermissionHandler {

  static requestLocationPermission = async (): Promise<boolean> => {
    const { status } = await Location.requestForegroundPermissionsAsync()
    return status !== 'granted' ? false : true
  }

  static requestMediaLibraryPermissionsAsync = async (): Promise<boolean> => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
      return status === 'granted'
    }
    return false
  }

}
