import React, { MutableRefObject, useEffect } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View,
  Image,
  TextInput,
} from 'react-native'
import { InputToolbar } from 'react-native-gifted-chat'
import { setAdjustResize, setAdjustPan } from 'rn-android-keyboard-adjust'

import { dynamicCSS, dynamicSpace } from '../../../utils/styleUtils'
import { styles } from '../MessageList.styled'
import { Box } from '../../Box'
import ArrowTopIcon from '../../../assets/icons/arrow_top.png'
import { InputComposer } from './InputComposer'
import useKeyboardListener from '../../../hooks/use-keyboardListener/useKeyboardListener'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { useLineCount } from '../../../hooks/use-inputLineCount/useLineCount'

type Props = {
  onSend: (message: string) => void
  props: unknown
  text: string
  onTextChanged: (v: string) => void
  composerInputRef?: MutableRefObject<TextInput>
  source: 'chat' | 'profile'
}
export const CustomInputToolbar: React.FC<Props> = ({
  onSend,
  props,
  text,
  onTextChanged,
  composerInputRef,
  source = 'chat',
}) => {
  const DynamicView = Platform.OS == 'ios' ? KeyboardAvoidingView : View
  const {keyboardVisible} = useKeyboardListener()
  const { bottomMargin,numberOfLine } = useSelector((state: RootState) => state.keyboardSlice)
  
// console.log(visible, bottomMargin, "=== hello world ===")
  useEffect(() => {
    if (Platform.OS == 'android') {
      setAdjustResize()
    }
    return () => {
      if (Platform.OS == 'android') {
        setAdjustPan()
      }
    }
  }, [])
  return (
    <DynamicView
      style={dynamicSpace(1).flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <InputToolbar
        {...props}
        containerStyle={
          [source == 'chat'
            ? styles.inputToolBarStyle
            : styles.inputToolBarForProfile]        
        }
        primaryStyle={{ height: 45}}
        // accessoryStyle={{marginBottom: 100}}
        renderSend={() => (
          <TouchableOpacity
            activeOpacity={Platform.OS == 'android' ? 0.5 : 1}
            style={dynamicCSS('maxWidth', 40)}
            onPress={() => {
              if (!onSend) {
                return
              }
              onSend(text?.trim())
              onTextChanged && onTextChanged('')
            }}
            disabled={!text}>
            <Box
              marginBottom={'five'}
              width={40}
              height={40}
              justifyContent="center"
              alignItems="center"
              backgroundColor={props?.text ? 'primary' : 'disabled_deep'}
              borderRadius={25}>
              <Image style={styles.sendIcon} source={ArrowTopIcon} />
            </Box>
          </TouchableOpacity>
        )}
        renderComposer={(composerProps) => {
          return (
            <InputComposer
              composerInputRef={composerInputRef}
              composerProps={composerProps}
              onTextChanged={onTextChanged}
            />
          )
        }}
      />
    </DynamicView>
  )
}
