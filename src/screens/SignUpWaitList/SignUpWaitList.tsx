import React, { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { Platform, Share } from 'react-native'
import { SignUpNotificationProps } from './SignUpWaitList.props'
import {
  SignUpWaitListContainer,
  SignUpWaitListButton,
  SignUpWaitListButton2,
  SignUpNotificationText,
  SignUpWaitListTitle,
  SignUpWaitListNumber,
  SignUpWaitListImage,
  SignUpTemplateContainer,
  SignUpTemplateContent,
  SignUpTemplateTitle,
  SignUpWaitListNotification,
} from './SignUpWaitList.styled'
import countdownImage from '../../assets/images/countdown.png'
import messageHandler from '../../utils/message-handler'
import { theme } from '../../theme'
import { translate } from '../../i18n'

const SignUpWaitListScreen = ({ navigation }: SignUpNotificationProps) => {
  const [locationUsers, setLocationUsers] = useState(0)
  const requiredNoOfUsers = 1000
  const downloadUrl =
    Platform.OS === 'ios'
      ? 'https://apps.apple.com/us/app/koin-catholic-groups-event/id1489387099'
      : 'https://play.google.com/store/apps/details?id=com.bauhauslabs.koin&hl=en_SG'
  const message = translate('signupWaitList.message')
  const subject = translate('signupWaitList.subject')

  const { data: user } = useQuery<TUser, Error>({
    queryKey: ['Me'],
    queryFn: () => getMe(),
  })
  const location = user?.location

  useEffect(() => {
    const getTotalLocalUsers = async () => {
      //TODO: Ensure to get the endpoint to fetch all users in the DB to get the no of users in that location.
      //Keeping this as zero since we are postponing waitlist.
      setLocationUsers(0)
    }
    getTotalLocalUsers()
  }, [user?.location])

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
          title: translate('signupWaitList.title'),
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
  }

  return (
    <SignUpTemplateContainer>
      <SignUpTemplateContent>
        <SignUpTemplateTitle>
          {translate('signupWaitList.weAreOnOurWay')}
        </SignUpTemplateTitle>
      </SignUpTemplateContent>
      <SignUpWaitListContainer>
        <SignUpWaitListImage source={countdownImage} />
        <SignUpWaitListTitle>{`${location} needs`}</SignUpWaitListTitle>
        <SignUpWaitListNumber>
          {`${requiredNoOfUsers - locationUsers}`}
        </SignUpWaitListNumber>
        <SignUpWaitListTitle>
          {translate('signupWaitList.moreSignupsToLaunch')}
        </SignUpWaitListTitle>
        <SignUpWaitListButton onPress={handleShareApp}>
          <SignUpNotificationText style={{ color: theme.colors.white }}>
            {translate('signupWaitList.letsGetThere')}
          </SignUpNotificationText>
        </SignUpWaitListButton>
        <SignUpWaitListButton2
          style={{ backgroundColor: theme.colors.white }}
          onPress={handleNotification}>
          <SignUpWaitListNotification>
            {translate('signupWaitList.tapToGetNotified')}
          </SignUpWaitListNotification>
        </SignUpWaitListButton2>
      </SignUpWaitListContainer>
    </SignUpTemplateContainer>
  )
}

export default SignUpWaitListScreen
