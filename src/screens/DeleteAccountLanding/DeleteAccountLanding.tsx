import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useQueryClient } from 'react-query'
import * as Amplitude from 'expo-analytics-amplitude'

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
import { useSendbirdContext } from '../../contexts/senbird'
import { AMPLITUDE_DELETE_ACCOUNT_EVENT } from '../../constants/amplitude'

const DeleteAccountLandingScreen = () => {
  const queryClient = useQueryClient()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout, clearAuthContext } = useAuthContext()
  const { clearSendbirdContext } = useSendbirdContext()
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
            onPress={() => {
              Amplitude.logEventAsync(AMPLITUDE_DELETE_ACCOUNT_EVENT)
              logout()
              clearAuthContext()
              clearSendbirdContext()
              queryClient.clear()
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
