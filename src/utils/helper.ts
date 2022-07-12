import { Platform } from 'react-native'

/**
 * @description device is android or ios
 * @returns true if ios else false
 */
export const isIOS = () => (Platform.OS === 'ios' ? true : false)

export const subtractYears = (numOfYears: number, date = new Date()) => {
  date.setFullYear(date.getFullYear() - numOfYears)
  return date
}
