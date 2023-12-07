import React, { useEffect, useState } from 'react'

import { useSelector } from 'react-redux'

import ChatList from '../../components/ChatList'
import { MessageListShimmer } from '../../components/MessageList/Shimmer'
import EmptySection from '../../components/EmptySection'

import { MatchesProps } from './Matches.props'
import { MatchesContainer, MatchesEmptyContainer } from './Matches.styled'
import { TConversation } from '../../fetchers/conversations.types'

import { AppDispatch, RootState } from '../../store'
import { ActivityIndicator } from '../../components/AccountModal/AccountModal.styled'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../store/user'

import { useTheme } from 'styled-components'
import { translate } from '../../i18n'
import { setConversation } from '../../store/matches'
import { Image, StyleSheet } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import TutorialModal from '../../components/TutorialModal'
import { useMutation } from 'react-query'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import { updateUserProfile } from '../../fetchers/users'
import MatchesEmptyImgSrc from '../../assets/icons/Matches_empty.png'
import { Box } from '../../components/Box'
import { palette } from '../../theme'

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const { conversations, isConversationsLoading, loading } = useSelector(
    (state: RootState) => state.matches
  )
  const [isMatchesTutorialOpen, setMatchesTutorialOpen] =
    useState<boolean>(false)
  const { user, isUserFetchLoading } = useSelector(
    (state: RootState) => state.auth
  )
  const dispatch = useDispatch<AppDispatch>()

  const theme = useTheme()
  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response?.likes_tutorial_watched) {
          dispatch(getUserThunk())
        }
      },
    }
  )

  useEffect(() => {
    if (user?.matches_tutorial_watched === false) {
      setTimeout(() => {
        setMatchesTutorialOpen(true)
      }, 1500)
    }
  }, [user])

  const handleChatPress = (conversation: TConversation) => {
    dispatch(setConversation(conversation))
    navigation.push('MESSAGES_NAVIGATOR')
  }

  if (!user) {
    // TODO: loading
    dispatch(getUserThunk())
    return <ActivityIndicator color={theme.colors['primary']} size={'large'} />
  }
  if (isUserFetchLoading && !conversations?.data?.length) {
    return <ActivityIndicator color={theme.colors['primary']} size={'large'} />
  }
  if ((isConversationsLoading || loading) && !conversations?.data?.length)
    return <MessageListShimmer />
// console.log(conversations?.data, "=-=-= conversation =-=-=")
  return (
    <>
      <Box style={styles.matchesContainer}>
        {!conversations || conversations?.data?.length == 0 ? (
          <Box style={styles.emptyContainer}>
            <EmptySection
              loading={isConversationsLoading || loading}
              message={translate('matches.youAreNewHere')}
              Image={
                <Image
                  source={MatchesEmptyImgSrc}
                  style={{
                    width: SCREEN_WIDTH * 0.6,
                    height: SCREEN_HEIGHT * 0.3,
                  }}
                />
              }
              description={translate('matches.emptyMatchesDescription')}
            />
          </Box>
        ) : (
          <ChatList authUser={user} onChatPress={handleChatPress} />
        )}
      </Box>
      <TutorialModal
        tutorial={translate('matches.whenTwoPeopleAreConnected')}
        islikedPage={false}
        visible={isMatchesTutorialOpen}
        onClose={() => setMatchesTutorialOpen(false)}
        onOk={() => {
          setMatchesTutorialOpen(false)
          mutateUpdateUserProfile({
            matches_tutorial_watched: true,
          })
        }}></TutorialModal>
    </>
  )
}

export default MatchesScreen
const styles = StyleSheet.create({
  emptyContainer: { 
    alignSelf: 'center', 
    marginTop: SCREEN_HEIGHT * 0.11 
  },
  matchesContainer: {
    flex: 1,
    backgroundColor: palette.background
  }
})
