import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  DeleteAccountLandingButton,
  DeleteAccountLandingButtonTitle,
  DeleteAccountLandingContainer,
  DeleteAccountLandingContentContainer,
  DeleteAccountLandingImage,
  DeleteAccountLandingSubtitle,
  DeleteAccountLandingTitle,
  DeleteAccountLandingTitleContainer,
} from './DeleteAccountLanding.styled'
import GroupImage from '../../assets/images/group.png'
import { useAuthContext } from '../../contexts/auth'
import { useRouteContext } from '../../contexts/route'
import { useConversationContext } from '../../contexts/conversation'
import { useRecommendationContext } from '../../contexts/recommendation'
import { useSendbirdContext } from '../../contexts/senbird'
import { useUserContext } from '../../contexts/user'
import * as Amplitude from 'expo-analytics-amplitude'
import { AMPLITUDE_DELETE_ACCOUNT_EVENT } from '../../constants/amplitude'

const DeleteAccountLandingScreen = () => {
  const { setCurrentUserRoute } = useRouteContext()
  const { logout, clearAuthContext } = useAuthContext()
  const { clearConversationContext } = useConversationContext()
  const { clearRecommendationContext } = useRecommendationContext()
  const { clearSendbirdContext } = useSendbirdContext()
  const { clearUserContext } = useUserContext()
  return (
    <SafeAreaView>
      <DeleteAccountLandingContainer>
        <DeleteAccountLandingTitleContainer>
          <DeleteAccountLandingTitle align="center">
            Thanks for spending time with us :)
          </DeleteAccountLandingTitle>
          <DeleteAccountLandingSubtitle align="center">
            Good luck out there!
          </DeleteAccountLandingSubtitle>
        </DeleteAccountLandingTitleContainer>
        <DeleteAccountLandingContentContainer>
          <DeleteAccountLandingImage source={GroupImage} />
          <DeleteAccountLandingButton
            onPress={async () => {
              await Amplitude.logEventAsync(AMPLITUDE_DELETE_ACCOUNT_EVENT)
              logout()
              clearAuthContext()
              clearConversationContext()
              clearRecommendationContext()
              clearSendbirdContext()
              clearUserContext()
              setCurrentUserRoute(null)
            }}>
            <DeleteAccountLandingButtonTitle>
              ta ta for now!
            </DeleteAccountLandingButtonTitle>
          </DeleteAccountLandingButton>
        </DeleteAccountLandingContentContainer>
      </DeleteAccountLandingContainer>
    </SafeAreaView>
  )
}

export default DeleteAccountLandingScreen
