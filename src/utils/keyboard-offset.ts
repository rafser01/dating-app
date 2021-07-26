import {
  KEYBOARD_OFFSET_BIG_SCREEN,
  KEYBOARD_OFFSET_SMALL_SCREEN,
} from '../constants/keyboard'
import { SCREEN_HEIGHT } from '../constants/layout'

export function keyboardOffset() {
  return SCREEN_HEIGHT >= 900
    ? KEYBOARD_OFFSET_BIG_SCREEN
    : KEYBOARD_OFFSET_SMALL_SCREEN
}
