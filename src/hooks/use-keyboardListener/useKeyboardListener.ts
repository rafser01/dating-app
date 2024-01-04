import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { Keyboard } from 'react-native'
import { setBottomMargin } from '../../store/common/keyboard/Keyboard.slice'

const useKeyboardListener = () => {
  const dispatch = useDispatch()
  const [keyboardVisible, setkeyboardVisible] = useState(false)

  useEffect(() => {
    const keyboardWillShow = (evt) => {
      dispatch(setBottomMargin(evt.endCoordinates.height))
      setkeyboardVisible(true)
    }

    const keyboardWillHide = () => {
      dispatch(setBottomMargin(0))
      setkeyboardVisible(false)
    }

    const willShow = Keyboard.addListener('keyboardWillShow', keyboardWillShow)
    const willHide = Keyboard.addListener('keyboardWillHide', keyboardWillHide)

    return () => {
      willShow.remove()
      willHide.remove()
    }
  }, [dispatch])

  return { keyboardVisible }
}

export default useKeyboardListener
