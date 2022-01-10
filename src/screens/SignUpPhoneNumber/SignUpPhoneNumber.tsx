import React from 'react'
import { useState } from 'react'
import { View, Platform } from 'react-native'
import Input from '../../components/Input'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SPECIAL_CHARACTERS_AND_SPACES_REG_EXP } from '../../constants/reg-exps'
import { useAuthContext } from '../../contexts/auth/auth.context'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { logger } from '../../utils/logger'
import messageHandler from '../../utils/message-handler'
import { normalizePhone } from '../../utils/normalize-phone'
import { SignUpPhoneNumberProps } from './SignUpPhoneNumber.props'
import {
  SignUpPhoneNumberContainer,
  SignUpPhoneNumberCountryCode,
} from './SignUpPhoneNumber.styled'
import PhoneIcon from '../../assets/icons/PhoneIcon.png'
import { SCREEN_HEIGHT } from '../../constants/layout'

const SignUpPhoneNumberScreen = ({
  navigation,
  route,
}: SignUpPhoneNumberProps) => {
  const [phone, setPhone] = useState('')
  const [transit, setTransit] = useState(false)
  const { createOTP, loadingOTP, setInCompletedSession } = useAuthContext()

  const handlePhoneChange = (text: string) => {
    setPhone(normalizePhone(text))
  }

  const handleNextPress = () => {
    setTransit(true)
    createOTP(phone.replace(SPECIAL_CHARACTERS_AND_SPACES_REG_EXP, ''))
      .then(async (res) => {
        logger.info('OTP', res.otp)
        setInCompletedSession('SIGN_UP_OTP_SCREEN')
        navigation.navigate('SIGN_UP_OTP_SCREEN', {
          phone,
          requestId: res.request_id,
          login: route.params ? route.params.login : false,
        })
      })
      .catch((err) => {
        messageHandler.danger(err.message, false)
      })
  }

  return (
    <>
      <SignUpTemplate
        icon={PhoneIcon}
        title="What’s your cell phone number?"
        subtext="We'll send you a text with a verification code to make sure you're real. Message and data rates may apply."
        disabled={phone.length < 12}
        loading={loadingOTP}
        onNextPress={handleNextPress}>
        <SignUpPhoneNumberContainer>
          <SignUpPhoneNumberCountryCode />
          <Input
            value={phone}
            onChangeText={handlePhoneChange}
            style={{
              width: '80%',
              fontSize: IS_BIG_SCREEN ? 38 : 34,
              paddingBottom: 0,
            }}
            keyboardType="numeric"
            autoFocus
          />
        </SignUpPhoneNumberContainer>
      </SignUpTemplate>
      <View
        style={{
          width: 10,
          height: 10,
          borderRadius: 10,
          backgroundColor: transit ? '#000' : '#DFDDDF',
          position: 'absolute',
          marginTop:
            Platform.OS === 'ios'
              ? SCREEN_HEIGHT * 0.16
              : SCREEN_HEIGHT * 0.135,
          marginLeft: 20,
        }}></View>
    </>
  )
}

export default SignUpPhoneNumberScreen
