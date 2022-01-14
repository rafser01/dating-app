import React, { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { Platform, Share } from 'react-native'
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
import messageHandler from '../../utils/message-handler'

const SignUpWaitListScreen = ({ navigation }: SignUpNotificationProps) => {
  const [locationUsers, setLocationUsers] = useState(0)
  const requiredNoOfUsers = 1000
  const downloadUrl =
    Platform.OS === 'ios'
      ? 'https://apps.apple.com/us/app/koin-catholic-groups-event/id1489387099'
      : 'https://play.google.com/store/apps/details?id=com.bauhauslabs.koin&hl=en_SG'
  const message =
    'Easily connect with Catholics like yourself and develop meaningful relationships'
  const subject = 'Join the Gather: Catholic relationships'

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const location = user?.location

  useEffect(() => {
    const getTotalLocalUsers = async () => {
      //TODO: Ensure to get the endpoint to fetch all users in the DB to get the no of users in that location.
      //Keeping this as zero since we are postponing waitlist.
      setLocationUsers(0)
    }
    getTotalLocalUsers()
  }, [user?.location])

  // const handleCompleteProfile = () => {
  //   //navigate to profile update screens
  //   // navigation.navigate('SIGN_UP_NAME_SCREEN')
  //   setInCompletedSession('SIGN_UP_WAITLIST_SCREEN')
  // }

  const handleShareApp = async () => {
    try {
      const messageAndUrl = subject
        .concat('\n\n')
        .concat(message)
        .concat('\n\n')
        .concat(downloadUrl)
      const result = await Share.share(
        {
          message: messageAndUrl,
          title: 'Join the Gather: Catholic relationships',
          url: 'https://photos.angel.co/startups/i/8337561-4e6557acde8d2bee9bb554fe56e04f38-medium_jpg.jpg?buster=1638848564',
        },
        {
          subject: subject,
        }
      )
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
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
