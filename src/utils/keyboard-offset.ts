import {
  KEYBOARD_MANUAL_OFFSET_BIG_SCREEN,
  KEYBOARD_MANUAL_OFFSET_SMALL_SCREEN,
  KEYBOARD_OFFSET_BIG_SCREEN,
  KEYBOARD_OFFSET_SMALL_SCREEN,
} from '../constants/keyboard'
import { SCREEN_HEIGHT } from '../constants/layout'

export function manualKeyboardOffset() {
  return SCREEN_HEIGHT >= 900
    ? KEYBOARD_MANUAL_OFFSET_BIG_SCREEN
    : KEYBOARD_MANUAL_OFFSET_SMALL_SCREEN
}

export function giftedKeyboardOffset() {
  return SCREEN_HEIGHT >= 900
    ? KEYBOARD_OFFSET_BIG_SCREEN
    : KEYBOARD_OFFSET_SMALL_SCREEN
}
