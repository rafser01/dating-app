import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Keyboard } from 'react-native'
import { ActivityIndicator, IconButton } from 'react-native-paper'
import { palette } from '../../theme/palette'
import { SignUpTemplateProps } from './SignUpTemplate.props'
import {
  SignUpTemplateContainer,
  SignUpTemplateKeyboard,
  SignUpTemplateContent,
  SignUpTemplateIcon,
  SignUpTemplateTitle,
  SignUpTemplateCloseIcon,
} from './SignUpTemplate.styled'

const SignUpTemplate = ({
  children,
  onNextPress,
  disabled = true,
  loading = false,
  title,
}: SignUpTemplateProps) => {
  const [inputPadding, setInputPadding] = useState(0)
  const navigation = useNavigation()

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardWillShow', evt => {
      setInputPadding(evt.endCoordinates.height)
    })
    const hideSubscription = Keyboard.addListener('keyboardWillHide', () => {
      setInputPadding(0)
    })

    return () => {
      Keyboard.removeSubscription(showSubscription)
      Keyboard.removeSubscription(hideSubscription)
    }
  }, [])

  return (
    <SignUpTemplateContainer>
      <SignUpTemplateKeyboard behavior="height">
        <SignUpTemplateContent>
          <SignUpTemplateCloseIcon onPress={navigation.goBack} />
          <SignUpTemplateTitle>{title}</SignUpTemplateTitle>
          {children}
        </SignUpTemplateContent>
        <SignUpTemplateIcon
          disabled={disabled}
          onPress={() => !loading && onNextPress && onNextPress()}
          style={{
            bottom: inputPadding + 18,
          }}>
          {loading ? (
            <ActivityIndicator color={palette.background} />
          ) : (
            <IconButton icon="arrow-right" color="white" size={20} />
          )}
        </SignUpTemplateIcon>
      </SignUpTemplateKeyboard>
    </SignUpTemplateContainer>
  )
}

export default SignUpTemplate
