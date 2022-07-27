import React from 'react'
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
  DeleteAccountLandingImage,
  DeleteAccountLandingSubtitle,
  DeleteAccountLandingTitle,
  ButtonContainer,
} from './DeleteAccountLanding.styled'
import GroupImage from '../../assets/images/groupImg.png'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DeleteAccountLandingScreen = ({ route }: any) => {
  const { reasons } = route.params
  const queryClient = useQueryClient()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearMessagesFromRedux } = useSendbirdContext()

  const { mutate: mutateDeleteAccount } = useMutation(
    (reasons: string[]) => deleteUserAccount(reasons),
    {
      onSuccess: async () => {
        logout()
        clearMessagesFromRedux()
        setCurrentUserRoute(null)
        queryClient.clear()
        await storage.clear()
      },
    }
  )

  const onPressDelete = async () => {
    await mutateDeleteAccount(reasons)
  }

  return (
    <DeleteAccountLandingContainer>
      <DeleteAccountLandingTitle align="center">
        Thanks for spending time with us :)
      </DeleteAccountLandingTitle>
      <DeleteAccountLandingSubtitle align="center">
        Good luck out there!
      </DeleteAccountLandingSubtitle>
      <ButtonContainer>
        <DeleteAccountLandingImage source={GroupImage} />
        <DeleteAccountLandingButton onPress={onPressDelete}>
          <DeleteAccountLandingButtonTitle>
            ta ta for now!
          </DeleteAccountLandingButtonTitle>
        </DeleteAccountLandingButton>
      </ButtonContainer>
    </DeleteAccountLandingContainer>
  )
}

export default DeleteAccountLandingScreen
