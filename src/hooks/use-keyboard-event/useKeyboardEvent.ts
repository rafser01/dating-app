import { useEffect } from 'react'
import { Keyboard, KeyboardEvent } from 'react-native'
type Props = {
  onKeyboardDidShow?: (e: KeyboardEvent) => void
  onKeyboardWillHide?: (e: KeyboardEvent) => void
  onKeyBoardWillShow?: (e: KeyboardEvent) => void
  onKeyBoardDidHide?: (e: KeyboardEvent) => void
}
export const useKeyboardEvent = ({
  onKeyboardWillHide,
  onKeyBoardWillShow,
  onKeyBoardDidHide,
  onKeyboardDidShow,
}: Props) => {
  useEffect(() => {
    const keyBoardWillShow = Keyboard.addListener(
      'keyboardWillShow',
      (e: KeyboardEvent) => {
        onKeyBoardWillShow && onKeyBoardWillShow(e)
      }
    )
    const keyBoardDidShow = Keyboard.addListener(
      'keyboardDidShow',
      (e: KeyboardEvent) => {
        onKeyboardDidShow && onKeyboardDidShow(e)
      }
    )
    const keyBoardWillHide = Keyboard.addListener(
      'keyboardWillHide',
      (e: KeyboardEvent) => {
        onKeyboardWillHide && onKeyboardWillHide(e)
      }
    )
    const keyBoardDidHide = Keyboard.addListener(
      'keyboardDidHide',
      (e: KeyboardEvent) => {
        onKeyBoardDidHide && onKeyBoardDidHide(e)
      }
    )

    return () => {
      keyBoardWillShow.remove()
      keyBoardWillHide.remove()
      keyBoardDidHide.remove()
      keyBoardDidShow.remove()
    }
  }, [])

  return {}
}
