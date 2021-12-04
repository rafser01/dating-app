import React from 'react'
// import { useState } from 'react'
import { SignUpNotificationProps } from './SignUpWaitList.props'
import {
  SignUpWaitListContainer,
  SignUpWaitListButton,
  SignUpNotificationText,
  SignUpWaitListTitle,
  SignUpWaitListNumber,
  SignUpWaitListImage,
  SignUpTemplateContainer,
  SignUpTemplateContent,
  SignUpTemplateTitle,
} from './SignUpWaitList.styled'
import countdownImage from '../../assets/images/countdown.png'
import { useAuthContext } from '../../contexts/auth'

const SignUpWaitListScreen = ({ navigation }: SignUpNotificationProps) => {
  const { user } = useAuthContext()
  // const [isEnabled, setIsEnabled] = useState<boolean | null>(null)
  // const [isValidRegion, setIsValidRegion] = useState<boolean>(false)
  // const { getUserProfile, updateUserProfile, loadingUpdateUser } =
  //   useUserContext()
  const location = user?.location

  const handleCompleteProfile = () => {
    //navigate to profile update screens
  }

  const handleShareApp = () => {
    // share app to other users
  }

  const handleNotification = () => {
    navigation.goBack()
    // navigation.navigate('SIGN_UP_NOTIFICATION_SCREEN')
  }

  return (
    <SignUpTemplateContainer>
      <SignUpTemplateContent>
        <SignUpTemplateTitle>We are on our way!</SignUpTemplateTitle>
      </SignUpTemplateContent>
      <SignUpWaitListContainer>
        <SignUpWaitListImage source={countdownImage} />
        <SignUpWaitListTitle>{`${location} needs`}</SignUpWaitListTitle>
        <SignUpWaitListNumber>
          {`${location?.countdown || '632'}`}
        </SignUpWaitListNumber>
        <SignUpWaitListTitle>more signups to launch</SignUpWaitListTitle>
        <SignUpWaitListButton
          style={{ backgroundColor: '#842BD7', marginTop: 10 }}
          onPress={handleShareApp}>
          <SignUpNotificationText style={{ color: 'white' }}>
            Let&apos;s get there
          </SignUpNotificationText>
        </SignUpWaitListButton>
        <SignUpWaitListButton
          style={{
            backgroundColor: 'white',
            borderColor: 'black',
            borderWidth: 2,
            marginBottom: 10,
          }}
          onPress={handleCompleteProfile}>
          <SignUpNotificationText style={{ color: 'black' }}>
            Complete my profile
          </SignUpNotificationText>
        </SignUpWaitListButton>
        <SignUpWaitListButton
          style={{ backgroundColor: 'white' }}
          onPress={handleNotification}>
          <SignUpNotificationText
            style={{ color: 'gray', textDecorationLine: 'underline' }}>
            Tap here to get notified when we launch
          </SignUpNotificationText>
        </SignUpWaitListButton>
      </SignUpWaitListContainer>
    </SignUpTemplateContainer>
  )
}

export default SignUpWaitListScreen
