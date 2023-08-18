import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { useState } from 'react'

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
  SignUpTemplateTitle,
  SignUpTemplateSubText,
  SignUpTemplateCloseIcon,
  SignUpTemplateDuIcon,
} from './SignUpTemplate.styled'
import { useKeyboardEvent } from '../../hooks/use-keyboard-event/useKeyboardEvent'

const SignUpTemplate = ({
  children,
  onNextPress,
  disabled = true,
  loading = false,
  closeIcon = true,
  title,
  subtext,
  icon,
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
    onKeyboardDidShow: (e: KeyboardEvent) => {
      if (Platform.OS == 'android') setInputPadding(e.endCoordinates.height)
    },
    onKeyBoardDidHide: () => {
      if (Platform.OS == 'android') setInputPadding(0)
    },
  })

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
          <SignUpTemplateTitle style={styles.title}>
            {title}
          </SignUpTemplateTitle>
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
  },
})
