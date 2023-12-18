import React, { useEffect, useState } from 'react'

import { useSelector } from 'react-redux'

import ChatList from '../../components/ChatList'
import { MessageListShimmer } from '../../components/MessageList/Shimmer'
import EmptySection from '../../components/EmptySection'

import { MatchesProps } from './Matches.props'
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
import { Box } from '../../components/Box'
import { palette } from '../../theme'
import { PushNotificationPreferencePrompt } from '../../components/Prompts/PushNotificationPreference'
import MatchesEmptyImageSource from '../../assets/images/DeleteSuccess.png'

const REPEAT_ENABLE_PUSH_NOTIFICATION_PROMPT = 72 * 60 * 60 * 1000 // 3 days to MS
const IMG_WIDTH_SIZE = SCREEN_WIDTH * 0.65
const IMG_HEIGHT_SIZE = SCREEN_HEIGHT * 0.325

const MatchesScreen = ({ navigation }: MatchesProps) => {
  const [isVisibleNotificationEnablePrompt, setVisibleOfNotificationPrompt] =
    useState<boolean>(false)
  const { conversations, isConversationsLoading, loading } = useSelector(
    (state: RootState) => state.matches
  )
  const [isMatchesTutorialOpen, setMatchesTutorialOpen] =
    useState<boolean>(false)
  const { user, isUserFetchLoading, seenEnablePushNotificationPreferences } =
    useSelector((state: RootState) => state.auth)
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

  useEffect(() => {
    setTimeout(() => {
      if (!user?.push_enabled_new_matches || !user?.push_enabled_new_messages) {
        if (seenEnablePushNotificationPreferences?.length) {
          const recentSeenTime =
            seenEnablePushNotificationPreferences[
              seenEnablePushNotificationPreferences.length - 1
            ].time
          const difference = new Date().getTime() - recentSeenTime

          if (difference > REPEAT_ENABLE_PUSH_NOTIFICATION_PROMPT) {
            // 10 days to MS
            processVisibilityOfEnablePreferencePrompt()
          }
        } else {
          processVisibilityOfEnablePreferencePrompt()
        }
      }
    }, 1000)
  }, [])

  useEffect(() => {
    setTimeout(() => {
      if (!user?.push_enabled_new_matches || !user?.push_enabled_new_messages) {
        if (seenEnablePushNotificationPreferences?.length) {
          const recentSeenTime =
            seenEnablePushNotificationPreferences[
              seenEnablePushNotificationPreferences.length - 1
            ].time
          const difference = new Date().getTime() - recentSeenTime

          if (difference > REPEAT_ENABLE_PUSH_NOTIFICATION_PROMPT) {
            // 10 days to MS
            processVisibilityOfEnablePreferencePrompt()
          }
        } else {
          processVisibilityOfEnablePreferencePrompt()
        }
      }
    }, 1000)
  }, [])

  const processVisibilityOfEnablePreferencePrompt = () => {
    setVisibleOfNotificationPrompt(true)
  }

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

  return (
    <>
      <Box style={styles.matchesContainer}>
        {!conversations || conversations?.data?.length == 0 ? (
          <Box style={styles.emptyContainer}>
            <EmptySection
              loading={isConversationsLoading || loading}
              message={translate('matches.noMatchesRightNow')}
              Image={
                <Image
                  source={MatchesEmptyImageSource}
                  style={{
                    width: IMG_WIDTH_SIZE,
                    height: IMG_HEIGHT_SIZE,
                  }}
                />
              }
              description={translate('matches.matchesAreMoreIntentional')}
            />
          </Box>
        ) : (
          <ChatList authUser={user} onChatPress={handleChatPress} />
        )}
      </Box>
      <PushNotificationPreferencePrompt
        enableAction={() => {
          mutateUpdateUserProfile({
            push_enabled_new_matches: true,
            push_enabled_new_messages: true,
          })
          setVisibleOfNotificationPrompt(false)
        }}
        isVisible={isVisibleNotificationEnablePrompt}
        close={() => {
          setVisibleOfNotificationPrompt(false)
        }}
      />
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
  },
  matchesContainer: {
    flex: 1,
    backgroundColor: palette.background,
  },
})
