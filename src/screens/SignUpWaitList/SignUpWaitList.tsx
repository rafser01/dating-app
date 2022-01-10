import React, { useEffect, useState } from 'react'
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
import { Share } from 'react-native'
import messageHandler from '../../utils/message-handler'

const SignUpWaitListScreen = ({ navigation }: SignUpNotificationProps) => {
  const { user } = useAuthContext()
  // const { setInCompletedSession } = useAuthContext()
  const [locationUsers] = useState(0)
  const location = user?.location
  const requiredNoOfUsers = 1000

  useEffect(() => {
    const getTotalLocalUsers = async () => {
      //TODO: Ensure to get the endpoint to fetch all users in the DB to get .
      // const totalUsersSignedup = await fetch(`${process.env.API_URI}/users`).then(res => res.json)
      // const totalLocalUsers = totalUsersSignedup.filter()
      // setLocationUsers(totalUsersSignedup?.length)
    }
    getTotalLocalUsers()
  }, [user?.location])

  // const handleCompleteProfile = () => {
  //   //navigate to profile update screens
  //   // navigation.navigate('SIGN_UP_NAME_SCREEN')
  //   setInCompletedSession('SIGN_UP_WAITLIST_SCREEN')
  // }

  const handleShareApp = async () => {
    // share app to other users
    try {
      const result = await Share.share({
        message:
          'Gather | easily connect with Catholics like yourself and develop meaningful relationships. Download gather now at: lets.comegather.app',
      })
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // eslint-disable-next-line @typescript-eslint/no-extra-semi
          ;('Download gather now at: lets.comegather.app')
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      messageHandler.danger(error?.message)
    }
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
          {`${requiredNoOfUsers - locationUsers}`}
        </SignUpWaitListNumber>
        <SignUpWaitListTitle>more signups to launch</SignUpWaitListTitle>
        <SignUpWaitListButton
          style={{ backgroundColor: '#842BD7', marginTop: 10 }}
          onPress={handleShareApp}>
          <SignUpNotificationText style={{ color: 'white' }}>
            Let&apos;s get there
          </SignUpNotificationText>
        </SignUpWaitListButton>
        {/* <SignUpWaitListButton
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
        </SignUpWaitListButton> */}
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
