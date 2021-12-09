import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Keyboard, View, Image } from 'react-native'
import { ActivityIndicator, IconButton } from 'react-native-paper'
import { palette } from '../../theme/palette'
import { SignUpTemplateProps } from './SignUpTemplate.props'
import {
  SignUpTemplateContainer,
  SignUpTemplateKeyboard,
  SignUpTemplateContent,
  SignUpTemplateIcon,
  SignUpTemplateTitle,
  SignUpTemplateSubText,
  SignUpTemplateCloseIcon,
} from './SignUpTemplate.styled'
import PhoneIcon from '../../assets/icons/PhoneIcon.png'
import { SCREEN_HEIGHT } from '../../constants/layout'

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
          {closeIcon && <SignUpTemplateCloseIcon onPress={navigation.goBack} />}
          <View
            style={{
              position: 'absolute',
              marginTop: SCREEN_HEIGHT * 0.09,
              paddingLeft: 20,
            }}>
            <Image
              source={icon}
              resizeMode="contain"
              style={{ width: 40, height: 40 }}
            />
          </View>
          <SignUpTemplateTitle>{title}</SignUpTemplateTitle>
          {children}
          <SignUpTemplateSubText>{subtext}</SignUpTemplateSubText>
        </SignUpTemplateContent>
        <SignUpTemplateIcon
          disabled={disabled}
          onPress={() => !loading && onNextPress && onNextPress()}
          style={{
            bottom: inputPadding,
          }}>
          {loading ? (
            <ActivityIndicator color={palette.background} />
          ) : (
            <IconButton icon="chevron-right" color="white" size={38} />
          )}
        </SignUpTemplateIcon>
      </SignUpTemplateKeyboard>
    </SignUpTemplateContainer>
  )
}

export default SignUpTemplate
