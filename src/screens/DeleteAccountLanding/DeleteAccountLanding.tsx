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
import { translate } from '../../i18n'
import { palette } from '../../theme'
import { StyleSheet } from 'react-native'
import { useDispatch } from 'react-redux'
import {
  AppDispatch,
  setNumberOfLikesSentIncrementThunk,
  setUser,
} from '../../store'
import { setConversations } from '../../store/matches'
import { updateLikes } from '../../store/likes'
import { sendbird } from '../../../AppWrapper'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DeleteAccountLandingScreen = ({ route }: any) => {
  const { reasons } = route.params
  const queryClient = useQueryClient()
  const { setCurrentUserRoute } = useRouteContext()
  const { logout } = useAuthContext()
  const { clearMessagesFromRedux } = useSendbirdContext()
  const dispatch = useDispatch<AppDispatch>()
  const { mutate: mutateDeleteAccount } = useMutation(
    (reasons: string[]) => deleteUserAccount(reasons),
    {
      onSuccess: async () => {
        logout()
        clearMessagesFromRedux()
        setCurrentUserRoute(null)
        queryClient.clear()
        dispatch(setConversations([]))
        dispatch(setNumberOfLikesSentIncrementThunk(0))
        dispatch(updateLikes([]))
        dispatch(setUser(null))
        sendbird.disconnect()
        await storage.clear()
      },
    }
  )

  const onPressDelete = async () => {
    await mutateDeleteAccount(reasons)
  }

  return (
    <DeleteAccountLandingContainer style={styles.container}>
      <DeleteAccountLandingTitle align="center">
        {translate('deleteAccountLanding.thanksForSpendingTime')}
      </DeleteAccountLandingTitle>
      <DeleteAccountLandingSubtitle align="center">
        {translate('deleteAccountLanding.goodLuck')}
      </DeleteAccountLandingSubtitle>
      <ButtonContainer>
        <DeleteAccountLandingImage source={GroupImage} />
        <DeleteAccountLandingButton onPress={onPressDelete}>
          <DeleteAccountLandingButtonTitle>
            {translate('deleteAccountLanding.tata')}
          </DeleteAccountLandingButtonTitle>
        </DeleteAccountLandingButton>
      </ButtonContainer>
    </DeleteAccountLandingContainer>
  )
}

export default DeleteAccountLandingScreen

const styles = StyleSheet.create({
  container: { backgroundColor: palette.white },
})
