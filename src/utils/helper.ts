import { Platform } from 'react-native'

/**
 * @description device is android or ios
 * @returns true if ios else false
 */
export const isIOS = () => (Platform.OS === 'ios' ? true : false)
