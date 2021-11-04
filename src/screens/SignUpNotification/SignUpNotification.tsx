import React from 'react'
import { useState, useEffect } from 'react'
import { Keyboard } from 'react-native'

import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNotificationProps } from './SignUpNotification.props'
import Input from '../../components/Input'
import {
  SignUpNotificationContainer,
  SignUpNotificationButton,
  SignUpNotificationText,
} from './SignUpNotification.styled'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'
import { useRoute } from '@react-navigation/native'

const SignUpNotificationScreen = ({ navigation }: SignUpNotificationProps) => {
  const route = useRoute()
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null)
  const [isValidRegion, setIsValidRegion] = useState<boolean>(false)
  const { getUserProfile, updateUserProfile, loadingUpdateUser } =
    useUserContext()
  const { location }: any = route.params

  const handleNextPress = () => {
    if (isEnabled === null) {
      return
    }

    updateUserProfile({
      push_enabled: isEnabled,
    })
      .then(() => {
        navigateUser()
      })
      .catch(err => {
        messageHandler.danger(err.message)
      })
  }

  // useEffect(() => {
  //   const enabledRegion = async () => {
  //     const enabled_regions = await getEnabledReion() //fetch from backend endpoint
  //     const is_enabled = enabled_regions.fitter(enabled_region => enabled_region.location === location)
  //     if(is_enabled !== undefined || is_enabled !== ""){
  //       setIsValidRegion(true)
  //     }
  //   }
  //   enabledRegion()
  // }, [location])

  const navigateUser = () => {
    if (isValidRegion) {
      navigation.navigate('SIGN_UP_GENDER_SCREEN')
    } else {
      navigation.navigate('WAITLIST_SCREEN')
    }
  }

  return (
    <SignUpTemplate
      title="Never miss a message from someone great"
      disabled={isEnabled === null}
      loading={loadingUpdateUser}
      onNextPress={handleNextPress}>
      <SignUpNotificationContainer>
        <SignUpNotificationButton
          disabled={!isEnabled}
          onPress={() => setIsEnabled(true)}>
          <SignUpNotificationText
            style={{ color: !isEnabled ? 'black' : 'white' }}>
            Enable notifications
          </SignUpNotificationText>
        </SignUpNotificationButton>
        <SignUpNotificationButton onPress={() => setIsEnabled(false)}>
          <SignUpNotificationText
            style={{ color: !isEnabled ? 'black' : 'white' }}>
            Disable notifications
          </SignUpNotificationText>
        </SignUpNotificationButton>
      </SignUpNotificationContainer>
    </SignUpTemplate>
  )
}

export default SignUpNotificationScreen
