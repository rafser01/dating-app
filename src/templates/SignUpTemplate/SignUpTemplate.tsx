import { useNavigation } from '@react-navigation/native'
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
  SignUpTemplateImage,
  SignUpTemplateIcon,
  SignUpTemplateSubText,
  SignUpTemplateCloseIcon,
  SignUpTemplateDuIcon,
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
  closeIcon = true,
  title,
  subtext,
  icon,
  titleStyle,
  contentStyle,
}: Props) => {
  const [inputPadding, setInputPadding] = useState(0)
  const navigation = useNavigation()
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
      style={dynamicCSS('marginTop', closeIcon ? 0 : SCREEN_HEIGHT * 0.1)}>
      <SignUpTemplateKeyboard behavior="height">
        {/** Content */}
        <Box style={[dynamicCSS('paddingHorizontal', 25), contentStyle]}>
          {closeIcon ? (
            <SignUpTemplateCloseIcon
              style={styles.closeIcon}
              onPress={navigation.goBack}
            />
          ) : (
            <SignUpTemplateDuIcon />
          )}
          {icon && (
            <Box marginTop={'xxxl'}>
              <SignUpTemplateImage
                style={dynamicCSS('marginLeft', -2)}
                source={icon}
                resizeMode="contain"
              />
            </Box>
          )}
          {/** Add progressbar here. Reusuable component */}
          <RestyleText style={[styles.title, titleStyle]}>{title}</RestyleText>
          {children}
          <SignUpTemplateSubText>{subtext}</SignUpTemplateSubText>
        </Box>
        {onNextPress && (
          <SignUpTemplateIcon
            isLoaction={title}
            disabled={disabled}
            onPress={() => !loading && onNextPress && onNextPress()}
            style={{
              bottom: inputPadding,
            }}>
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
    fontWeight: Platform.OS == 'ios' ? '700' : '500',
    fontSize: Platform.OS == 'ios' ? 32 : 30,
    fontFamily: typography['sourceSerif4'],
    marginTop: 15,
    lineHeight: 39,
  },
  closeIcon: { marginTop: 20, marginRight: -10 },
})
