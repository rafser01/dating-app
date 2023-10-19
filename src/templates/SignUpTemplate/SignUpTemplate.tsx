import { useNavigation } from '@react-navigation/native'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { setAdjustResize, setAdjustPan } from 'rn-android-keyboard-adjust'

import { KeyboardEvent, Platform, StyleSheet } from 'react-native'
import { ActivityIndicator, IconButton } from 'react-native-paper'
import { testAutomationIds } from '../../constants'

import { palette } from '../../theme/palette'

import { SignUpTemplateProps } from './SignUpTemplate.props'
import {
  SignUpTemplateContainer,
  SignUpTemplateKeyboard,
  SignUpTemplateContent,
  SignUpTemplateView,
  SignUpTemplateImage,
  SignUpTemplateIcon,
  SignUpTemplateSubText,
  SignUpTemplateCloseIcon,
  SignUpTemplateDuIcon,
} from './SignUpTemplate.styled'
import { useKeyboardEvent } from '../../hooks/use-keyboard-event/useKeyboardEvent'
import { RestyleText } from '../../components/ReStyleText'
import { typography } from '../../theme'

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
}: SignUpTemplateProps) => {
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
    <SignUpTemplateContainer>
      <SignUpTemplateKeyboard behavior="height">
        <SignUpTemplateContent>
          {closeIcon ? (
            <SignUpTemplateCloseIcon onPress={navigation.goBack} />
          ) : (
            <SignUpTemplateDuIcon />
          )}
          <SignUpTemplateView>
            <SignUpTemplateImage source={icon} resizeMode="contain" />
          </SignUpTemplateView>
          <RestyleText style={[styles.title, titleStyle]}>{title}</RestyleText>
          {children}
          <SignUpTemplateSubText>{subtext}</SignUpTemplateSubText>
        </SignUpTemplateContent>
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
                color="white"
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
    fontWeight: Platform.OS == 'ios' ? 'bold' : '500',
    fontSize: Platform.OS == 'ios' ? 32 : 30,
    fontFamily: typography['sourceSerif4'],
    marginTop: '20%',
    paddingLeft: 10,
  },
})
