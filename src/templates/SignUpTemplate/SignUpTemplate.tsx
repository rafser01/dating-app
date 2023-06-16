import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Keyboard, Platform, StyleSheet } from 'react-native'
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

  useEffect(() => {
    Keyboard.addListener('keyboardWillShow', (evt) => {
      setInputPadding(evt.endCoordinates.height)
    })
    Keyboard.addListener('keyboardWillHide', () => {
      setInputPadding(0)
    })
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
