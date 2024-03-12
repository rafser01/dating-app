import { NativeModules, Platform } from 'react-native'
import { SCREEN_HEIGHT } from './layout'

export const DEFAULT_SELECTED_ELEMENT_APPEARANCE_TIME = 500
export const MARGIN_TOP = 15
export const NAME_HEIGHT = 60
export const COMMENT_HEIGHT = 120
export const Z_INDEX_OF_IMAGE = 100
export const Z_INDEX_OF_TITLE = 1
export const Z_INDEX_OF_COMMENT = 200
export const Z_INDEX_ANIMATED_ELEMENT = 190
export const Z_INDEX_DISCOVER_FULL_SCREEN_LOADER = 1000
export const Z_INDEX_HEADER = 180
export const SCROLL_VIEW_TOP = SCREEN_HEIGHT * 0.05
export const SCROLL_VIEW_TOP_DISCOVER = SCREEN_HEIGHT * 0.125
export const SCROLL_VIEW_TOP_IN_DISCOVER_FOR_INTERESTED_USER =
  SCREEN_HEIGHT * 0.065

export const DURATION_A = 50
export const DURATION_B = 100
export const DURATION_C = 200
export const DURATION_D = 500

export let contentScrollY = 0
export const setContentScrollY = (v: number) => {
  contentScrollY = v
}

export const STATUSBAR_HEIGHT =
  Platform.OS == 'ios' ? '10%' : NativeModules?.StatusBarManager?.HEIGHT

export const ANDROID_INTENSITY_FOR_BLUR_VIEW = 330
