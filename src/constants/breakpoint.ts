import { SCREEN_HEIGHT, SCREEN_WIDTH } from './layout'
import { Platform } from 'react-native'

export const IS_BIG_SCREEN = SCREEN_WIDTH >= 400 ? true : false
export const IS_LONG_SCREEN = SCREEN_HEIGHT >= 820 ? true : false
export const IS_TINY_SCREEN = SCREEN_WIDTH <= 375 ? true : false
export const IS_IOS = Platform.OS === 'ios' ? true : false

export const MEDIA_VALUE = {
  STANDARD_WIDTH: 414,
  STANDARD_HEIGHT: 896,
  SCREEN_PIXEL: 1.273,
  LARGE_SCREEN_WIDTH: 786,
}


export const MAX_NUMBER_OF_LINES = 5
export const MINIMUM_HEIGHT = 44