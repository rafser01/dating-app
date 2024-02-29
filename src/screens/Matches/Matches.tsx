import React, { useEffect, useState } from 'react'

import { useSelector } from 'react-redux'

import ChatList from '../../components/ChatList'

import EmptySection from '../../components/EmptySection'

import { MatchesProps } from './Matches.props'
import { TConversation } from '../../fetchers/conversations.types'

import { AppDispatch, RootState } from '../../store'
import { useDispatch } from 'react-redux'
import { getUserThunk } from '../../store/user'

import { useTheme } from 'styled-components'
import { translate } from '../../i18n'
import { setConversation } from '../../store/matches'
import { Image, StyleSheet, ActivityIndicator } from 'react-native'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants'
import TutorialModal from '../../components/TutorialModal'
import { useMutation } from 'react-query'
import { TUser, TUserUpdateRequest } from '../../fetchers/users.types'
import { updateUserProfile } from '../../fetchers/users'
import { Box } from '../../components/Box'
import { palette } from '../../theme'
import { PushNotificationPreferencePrompt } from '../../components/Prompts/PushNotificationPreference'
import MatchesEmptyImageSource from '../../assets/images/DeleteSuccess.png'
import TabHeader from '../../navigation/components/TabHeader'

const REPEAT_ENABLE_PUSH_NOTIFICATION_PROMPT = 24 * 60 * 60 * 1000 // 1 day to MS
const IMG_WIDTH_SIZE = SCREEN_WIDTH * 0.65
const IMG_HEIGHT_SIZE = SCREEN_HEIGHT * 0.325

export const MatchesScreen = ({ navigation }: MatchesProps) => {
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
    let isMounted = true
    if (user?.matches_tutorial_watched === false) {
      setTimeout(() => {
        if (isMounted) setMatchesTutorialOpen(true)
      }, 1500)
    }
    return () => {
      isMounted = false
    }
  }, [user])

  useEffect(() => {
    let isMounted = true
    // dispatch(getConversationsThunk()) // TODO: moved to initDATA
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
            if (isMounted) processVisibilityOfEnablePreferencePrompt()
          }
        } else {
          if (isMounted) processVisibilityOfEnablePreferencePrompt()
        }
      } else if (
        user?.push_enabled_new_matches &&
        user?.push_enabled_new_messages &&
        isVisibleNotificationEnablePrompt
      ) {
        setVisibleOfNotificationPrompt(false)
      }
    }, 1000)

    return () => {
      isMounted = false
    }
  }, [user?.push_enabled_new_matches, !user?.push_enabled_new_messages])

  const processVisibilityOfEnablePreferencePrompt = () => {
    setVisibleOfNotificationPrompt(true)
  }

  const handleChatPress = (conversation: TConversation) => {
    dispatch(setConversation(conversation))
    navigation.push('MESSAGES_NAVIGATOR')
  }

  if (!user) {
    return (
      <ActivityIndicator
        style={styles.loader}
        color={theme.colors['primary']}
        size={'large'}
      />
    )
  }
  if (isUserFetchLoading && !conversations?.data?.length) {
    return (
      <ActivityIndicator
        style={styles.loader}
        color={theme.colors['primary']}
        size={'large'}
      />
    )
  }
  // if ((isConversationsLoading || loading) && !conversations?.data?.length)
  //   return <MessageListShimmer />

  return (
    <>
      <Box style={styles.matchesContainer}>
        {/** Empty Screen */}
        {!conversations || conversations?.data?.length == 0 ? (
          <>
            <TabHeader title="Matches" />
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
          </>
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

const styles = StyleSheet.create({
  emptyContainer: {
    alignSelf: 'center',
  },
  matchesContainer: {
    flex: 1,
    backgroundColor: palette.background,
    zIndex: 1,
  },
  loader: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
})
