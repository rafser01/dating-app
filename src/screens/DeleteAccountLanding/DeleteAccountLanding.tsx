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

const DeleteAccountLandingScreen = () => {
  const { logout } = useAuthContext()
  const { setCurrentUserRoute } = useRouteContext()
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
              logout()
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
