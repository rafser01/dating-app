import * as Location from 'expo-location'

export class PermissionHandler {
  static requestLocationPermission = async (): Promise<boolean> => {
    const { status } = await Location.requestForegroundPermissionsAsync()
    return status !== 'granted' ? false : true
  }
}
