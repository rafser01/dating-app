import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react'
import { Keyboard } from 'react-native'

import { translate } from '../../i18n'

import { InputChatProps } from './InputChat.props'
import { CustomInputToolbar } from '../MessageList/components/CustomInputToolbar'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

const InputChat = forwardRef(({ onSend }: InputChatProps, ref) => {
  const [message, setMessage] = useState<string>('')

  const handleSend = () => {
    onSend(message)
  }
  const marginBottomSharedValue = useSharedValue(0)
  const inputChatOpacity = useSharedValue(1)
  useImperativeHandle(ref, () => ({
    animateIn() {
      inputChatOpacity.value = withTiming(1, { duration: 800 })
    },
    animateOut() {
      inputChatOpacity.value = withTiming(0, { duration: 500 })
    },
  }))
  useEffect(() => {
    const keyboardShowListener = Keyboard.addListener('keyboardDidShow', () => {
      marginBottomSharedValue.value = withTiming(50, { duration: 500 })
    })
    const keyboardHideListener = Keyboard.addListener(
      'keyboardWillHide',
      () => {
        marginBottomSharedValue.value = withTiming(0, { duration: 500 })
      }
    )
    return () => {
      keyboardHideListener.remove()
      keyboardShowListener.remove()
    }
  }, [])

  const container = useAnimatedStyle(() => ({
    marginBottom: marginBottomSharedValue.value,
    opacity: inputChatOpacity.value,
  }))

  return (
    <Animated.View style={container}>
      <CustomInputToolbar
        source="profile"
        onTextChanged={setMessage}
        onSend={handleSend}
        props={{
          text: message,
          placeholder: translate('common.sendAMessage'),
          value: message,
        }}
        text={message}
      />
    </Animated.View>
  )
})

export default InputChat
