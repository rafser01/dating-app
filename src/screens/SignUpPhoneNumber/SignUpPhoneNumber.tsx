import React from 'react'
import { useState } from 'react'
import { View, Platform, Alert } from 'react-native'

import { useMutation } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

import { createOTP } from '../../fetchers/auth'
import { TCreateOTPResponse } from '../../fetchers/auth.types'
import Input from '../../components/Input'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { SPECIAL_CHARACTERS_AND_SPACES_REG_EXP } from '../../constants/reg-exps'
import SignUpTemplate from '../../templates/SignUpTemplate'
// import messageHandler from '../../utils/message-handler'
import { normalizePhone } from '../../utils/normalize-phone'
import { SignUpPhoneNumberProps } from './SignUpPhoneNumber.props'
import {
  SignUpPhoneNumberContainer,
  SignUpPhoneNumberCountryCode,
} from './SignUpPhoneNumber.styled'
import PhoneIcon from '../../assets/icons/PhoneIcon.png'
import { SCREEN_HEIGHT } from '../../constants/layout'
import ErrorModal from '../../components/ErroModal'
import { AMPLITUDE_FILL_PHONE_NUMBER } from '../../constants/amplitude'

const SignUpPhoneNumberScreen = ({
  navigation,
  route,
}: SignUpPhoneNumberProps) => {
  const [phone, setPhone] = useState('')
  const [transit, setTransit] = useState(false)
  const [showError, setShowError] = useState(false)

  const { mutate: mutateCreateOTP, isLoading: loadingCreateOTP } = useMutation(
    (phone: string) => createOTP(phone),
    {
      onSuccess: (response: TCreateOTPResponse) => {
        console.log('OTP', response.otp)
        Amplitude.setUserIdAsync(phone)
        Amplitude.logEventWithPropertiesAsync(AMPLITUDE_FILL_PHONE_NUMBER, {
          phone,
        })
        navigation.navigate('SIGN_UP_OTP_SCREEN', {
          phone,
          requestId: response.request_id,
          login: route.params ? route.params.login : false,
        })
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        setShowError(true)
        console.log(err.response.data)
        // messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  const reportError = () => {
    Alert.alert('Error Reported', 'Thanks for reporting this error.', [
      {
        text: 'Ok',
        onPress: () => navigation.goBack(),
        style: 'cancel',
      },
    ])
  }

  const closeModal = () => {
    setShowError(false)
  }

  const handlePhoneChange = (text: string) => {
    setPhone(normalizePhone(text))
  }

  const handleNextPress = async () => {
    setTransit(true)
    await mutateCreateOTP(
      phone.replace(SPECIAL_CHARACTERS_AND_SPACES_REG_EXP, '')
    )
  }

  return (
    <>
      <SignUpTemplate
        icon={PhoneIcon}
        title="What’s your cell phone number?"
        subtext="We'll send you a text with a verification code to make sure you're real. Message and data rates may apply."
        disabled={phone.length < 12}
        loading={loadingCreateOTP}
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
        }}
      />
      {showError && (
        <ErrorModal
          visible={showError}
          onClose={closeModal}
          onOk={reportError}
          tutorial="Hmm..."
          islikedPage={false}
        />
      )}
    </>
  )
}

export default SignUpPhoneNumberScreen
