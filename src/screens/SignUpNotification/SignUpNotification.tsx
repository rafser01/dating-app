import React from 'react'
import { useState, useEffect } from 'react'
import SignUpTemplate from '../../templates/SignUpTemplate'
import { SignUpNotificationProps } from './SignUpNotification.props'
import {
  SignUpNotificationContainer,
  SignUpNotificationButton,
  SignUpNotificationText,
} from './SignUpNotification.styled'
import { useUserContext } from '../../contexts/user/user.context'
import messageHandler from '../../utils/message-handler'
import { useAuthContext } from '../../contexts/auth'

const approvedRegions = [
  { location: 'Washington, DC' },
  { location: 'Texas' },
  { location: 'New York' },
]

const SignUpNotificationScreen = ({ navigation }: SignUpNotificationProps) => {
  const { user } = useAuthContext()
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null)
  const [isValidRegion, setIsValidRegion] = useState<boolean>(false)
  const { updateUserProfile, loadingUpdateUser } = useUserContext()
  const { setInCompletedSession } = useAuthContext()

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

  useEffect(() => {
    const enabledRegion = async () => {
      const enabled_regions = approvedRegions
      const is_enabled = enabled_regions.filter(
        (enabled_region: { location: string | null | undefined }) =>
          enabled_region.location === user?.location
      )
      if (is_enabled !== undefined || is_enabled !== '') {
        setIsValidRegion(true)
      }
    }
    enabledRegion()
  }, [user])

  const navigateUser = () => {
    if (isValidRegion) {
      setInCompletedSession('SIGN_UP_NAME_SCREEN')
      navigation.navigate('SIGN_UP_NAME_SCREEN')
    } else {
      setInCompletedSession('SIGN_UP_WAITLIST_SCREEN')
      navigation.navigate('SIGN_UP_WAITLIST_SCREEN')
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
          style={{
            backgroundColor:
              isEnabled === null || !isEnabled ? '#f6f6f6' : '#842BD7',
          }}
          onPress={() => setIsEnabled(true)}>
          <SignUpNotificationText
            style={{
              color: isEnabled === null || !isEnabled ? 'black' : 'white',
            }}>
            Enable notifications
          </SignUpNotificationText>
        </SignUpNotificationButton>
        <SignUpNotificationButton
          style={{
            backgroundColor:
              isEnabled === null || isEnabled ? '#f6f6f6' : '#842BD7',
          }}
          onPress={() => setIsEnabled(false)}>
          <SignUpNotificationText
            style={{
              color: isEnabled === null || isEnabled ? 'black' : 'white',
            }}>
            Disable notifications
          </SignUpNotificationText>
        </SignUpNotificationButton>
      </SignUpNotificationContainer>
    </SignUpTemplate>
  )
}

export default SignUpNotificationScreen
