import React, { MutableRefObject, useEffect } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View,
  Image,
  TextInput,
  StyleSheet,
} from 'react-native'
import { InputToolbar } from 'react-native-gifted-chat'
import { setAdjustResize, setAdjustPan } from 'rn-android-keyboard-adjust'

import { dynamicCSS, dynamicSpace } from '../../../utils/styleUtils'
import { Box } from '../../Box'
import ArrowTopIcon from '../../../assets/icons/arrow_top.png'
import { InputComposer } from './InputComposer'
import { useDispatch } from 'react-redux'
import { palette } from '../../../theme'
import { SCREEN_HEIGHT } from '../../../constants'
import { IS_LONG_SCREEN } from '../../../constants/breakpoint'
import { setNumberOfInputLine } from '../../../store/common/keyboard'
import { HIT_SLOP } from '../../../constants/staticValue'

type Props = {
  onSend: (message: string) => void
  props: unknown
  text: string
  onTextChanged: (v: string) => void
  composerInputRef?: MutableRefObject<TextInput>
  source: 'chat' | 'profile'
  onLineNumberChange?: (v: number) => void
}

const HEIGHT = SCREEN_HEIGHT * (IS_LONG_SCREEN ? 0.068 : 0.06)
export const CustomInputToolbar: React.FC<Props> = ({
  onSend,
  props,
  text,
  onTextChanged,
  composerInputRef,
  source = 'chat',
  onLineNumberChange,
}) => {
  const DynamicView = Platform.OS == 'ios' ? KeyboardAvoidingView : View
  const dispatch = useDispatch()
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
        containerStyle={[
          source == 'chat'
            ? styles.inputToolBarStyle
            : styles.inputToolBarForProfile,
        ]}
        primaryStyle={[
          source == 'chat' ? styles.inputToolbarPrimaryStyle : undefined,
        ]}
        renderSend={() => (
          <TouchableOpacity
            activeOpacity={Platform.OS == 'android' ? 0.5 : 1}
            hitSlop={HIT_SLOP}
            style={dynamicCSS('maxWidth', 40)}
            onPress={() => {
              if (!onSend) {
                return
              }
              onSend(text?.trim())
              onTextChanged && onTextChanged('')
              dispatch(setNumberOfInputLine(1))
            }}
            disabled={!text}>
            <Box
              marginBottom={'tiny'}
              width={37}
              height={37}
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
              onLineNumberChange={onLineNumberChange}
            />
          )
        }}
      />
    </DynamicView>
  )
}

export const styles = StyleSheet.create({
  inputToolBarStyle: {
    borderTopWidth: 0,
    backgroundColor: Platform.OS == 'ios' ? palette.transparent : palette.white,
    paddingHorizontal: 5,
  },
  sendIcon: {
    width: 13,
    height: 22,
  },
  inputToolBarForProfile: {
    borderTopWidth: 0,
    padding: 10,
    marginBottom: 10,
  },
  inputToolbarPrimaryStyle: {
    height: HEIGHT,
  },
})
