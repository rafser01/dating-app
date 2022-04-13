import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation } from 'react-query'
import { useQueryClient } from 'react-query'

import { storage } from '../../utils/storage'
import { deleteUserAccount } from '../../fetchers/users'
import { useAuthContext } from '../../contexts/auth'
import { useRouteContext } from '../../contexts/route'
import { useSendbirdContext } from '../../contexts/senbird'

import {
  DeleteAccountLandingButton,
  DeleteAccountLandingButtonTitle,
  DeleteAccountLandingContainer,
  DeleteAccountLandingContentContainer,
  DeleteAccountLandingImage,
  DeleteAccountLandingSubtitle,
  DeleteAccountLandingTitle,
  DeleteAccountLandingTitleContainer,
  DeleteAccountLandingButtonPadding,
} from './DeleteAccountLanding.styled'
import GroupImage from '../../assets/images/groupImg.png'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DeleteAccountLandingScreen = ({ route }: any) => {
  const { reasons } = route.params
  const queryClient = useQueryClient()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearSendbirdContext } = useSendbirdContext()

  const { mutate: mutateDeleteAccount } = useMutation(
    (reasons: string[]) => deleteUserAccount(reasons),
    {
      onSuccess: async () => {
        logout()
        clearSendbirdContext()
        setCurrentUserRoute(null)
        queryClient.clear()
        await storage.clear()
      },
    }
  )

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
          <DeleteAccountLandingImage source={GroupImage} resizeMode="contain" />
          <DeleteAccountLandingButton
            onPress={async () => {
              await mutateDeleteAccount(reasons)
            }}>
            <DeleteAccountLandingButtonTitle>
              ta ta for now!
            </DeleteAccountLandingButtonTitle>
          </DeleteAccountLandingButton>
          <DeleteAccountLandingButtonPadding></DeleteAccountLandingButtonPadding>
        </DeleteAccountLandingContentContainer>
      </DeleteAccountLandingContainer>
    </SafeAreaView>
  )
}

export default DeleteAccountLandingScreen
