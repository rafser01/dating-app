import React, { ReactNode, useEffect } from 'react'
import { useState } from 'react'
import { setAdjustResize, setAdjustPan } from 'rn-android-keyboard-adjust'

import {
  KeyboardEvent,
  Platform,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native'
import { ActivityIndicator, IconButton } from 'react-native-paper'
import { SCREEN_HEIGHT, testAutomationIds } from '../../constants'

import { palette } from '../../theme/palette'

import {
  SignUpTemplateContainer,
  SignUpTemplateKeyboard,
  SignUpTemplateIcon,
  SignUpTemplateSubText,
} from './SignUpTemplate.styled'
import { useKeyboardEvent } from '../../hooks/use-keyboard-event/useKeyboardEvent'
import { RestyleText } from '../../components/ReStyleText'
import { typography } from '../../theme'
import { Box } from '../../components/Box'
import { dynamicCSS } from '../../utils/styleUtils'

type Props = {
  children: ReactNode
  disabled?: boolean
  onNextPress?: () => void
  title?: string
  subtext?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any
  loading?: boolean
  closeIcon?: boolean
  titleStyle?: TextStyle
  contentStyle?: ViewStyle
}

const SignUpTemplate = ({
  children,
  onNextPress,
  disabled = true,
  loading = false,
  title,
  subtext,
  titleStyle,
  contentStyle,
}: Props) => {
  const [inputPadding, setInputPadding] = useState(0)
  useKeyboardEvent({
    onKeyBoardWillShow: (e: KeyboardEvent) => {
      if (Platform.OS == 'ios') {
        setInputPadding(e.endCoordinates.height - 20)
      }
    },
    onKeyboardWillHide: () => {
      if (Platform.OS == 'ios') {
        setInputPadding(0)
      }
    },
  })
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
    <SignUpTemplateContainer
      style={dynamicCSS('marginTop', SCREEN_HEIGHT * 0.17)}>
      <SignUpTemplateKeyboard behavior="height">
        {/** Content */}
        <Box style={[dynamicCSS('paddingHorizontal', 25), contentStyle]}>
          <RestyleText style={[styles.title, titleStyle]}>
            {title || ''}
          </RestyleText>
          {children}
          <SignUpTemplateSubText>{subtext}</SignUpTemplateSubText>
        </Box>
        {onNextPress && (
          <SignUpTemplateIcon
            isLoaction={title}
            disabled={disabled}
            onPress={() => !loading && onNextPress && onNextPress()}
            style={[
              {
                bottom: inputPadding,
              },
              dynamicCSS('zIndex', 100),
            ]}>
            {loading ? (
              <ActivityIndicator color={palette.background} />
            ) : (
              <IconButton
                testID={testAutomationIds.testBtnNext}
                icon="chevron-right"
                color={disabled ? palette.grey10 : palette.white}
                size={38}
              />
            )}
          </SignUpTemplateIcon>
        )}
      </SignUpTemplateKeyboard>
    </SignUpTemplateContainer>
  )
}

export default SignUpTemplate

const styles = StyleSheet.create({
  title: {
    fontWeight: Platform.OS == 'ios' ? '700' : '100',
    fontSize: Platform.OS == 'ios' ? 32 : 30,
    fontFamily:
      Platform.OS == 'ios'
        ? typography['sourceSerif4']
        : typography['SourceSerif4_18pt-Bold'],
    lineHeight: 39,
  },
})
