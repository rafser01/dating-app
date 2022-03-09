import { SCREEN_WIDTH } from './layout'
import { Platform } from 'react-native'

export const IS_BIG_SCREEN = SCREEN_WIDTH >= 400 ? true : false
export const IS_TINY_SCREEN = SCREEN_WIDTH <= 375 ? true : false
export const IS_IOS = Platform.OS === 'ios' ? true : false
