// import {
//   check,
//   PERMISSIONS,
//   RESULTS,
//   request,
//   Permission,
// } from 'react-native-permissions'
// import {Platform} from 'react-native'
import * as Location from 'expo-location'
import { LocationObject } from 'expo-location'
// import { LocationObject } from 'expo-location'
export class PermissionHandler {
  // async requestCameraPermission(): Promise<boolean> {
  //   const permission = Platform.select({
  //     ios: PERMISSIONS.IOS.CAMERA,
  //     android: PERMISSIONS.ANDROID.CAMERA,
  //   }) as Permission
  //   // Check if the permissions is granted
  //   const granted = await check(permission)
  //   if (granted === RESULTS.BLOCKED) return false
  //   if (granted === RESULTS.GRANTED) return true
  //   // Request the required permission
  //   const result = await request(permission)
  //   if (result === RESULTS.GRANTED) return true
  //   return false
  // }

  static requestLocationPermission = async (): Promise<
    LocationObject | undefined
  > => {
    const { status } = await Location.requestForegroundPermissionsAsync()
    // Check if the permissions is granted
    if (status !== 'granted') {
      return undefined
    }
    const location: LocationObject = await Location.getCurrentPositionAsync({})
    return location
  }
}
